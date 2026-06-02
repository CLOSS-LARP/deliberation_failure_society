document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const sidebar = document.getElementById('docs-sidebar');
  const sidebarOverlay = document.getElementById('docs-sidebar-overlay');
  const sidebarToggle = document.getElementById('docs-sidebar-toggle');
  const mobileTitle = document.getElementById('docs-mobile-title');
  const docContent = document.getElementById('doc-content');
  const loader = document.getElementById('docs-loader');
  const errorContainer = document.getElementById('docs-error');
  const errorMsg = document.getElementById('docs-error-msg');
  const retryBtn = document.getElementById('docs-retry-btn');
  const menuItems = document.querySelectorAll('.docs-menu-item');

  // Currently active file path
  let currentFile = '';

  // Configure marked.js options
  if (window.marked) {
    marked.setOptions({
      gfm: true,
      breaks: true,
      headerIds: true,
      mangle: false,
      silent: false
    });
  }

  // Load a Markdown document
  async function loadDocument(filePath, hashName) {
    if (!filePath) return;
    
    currentFile = filePath;
    
    // UI states
    loader.style.display = 'flex';
    docContent.style.display = 'none';
    errorContainer.style.display = 'none';
    
    // Update active menu class
    menuItems.forEach(item => {
      if (item.getAttribute('href') === `#${hashName}`) {
        item.classList.add('active');
        // Update browser/mobile header title
        const cleanTitle = item.textContent.trim();
        if (mobileTitle) mobileTitle.textContent = cleanTitle;
        document.title = `${cleanTitle} - 資料と設計ファイル - 熟議不能社会`;
      } else {
        item.classList.remove('active');
      }
    });

    try {
      // Fetch with cache busting to prevent stale doc issues during development
      const response = await fetch(`${filePath}?t=${new Date().getTime()}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status} (おそらくファイルが存在しないか、ローカルサーバー経由でないためアクセスできません)`);
      }
      
      const markdownText = await response.text();
      
      // Parse markdown to HTML using marked.js
      if (window.marked) {
        // Adjust paths inside markdown if necessary (e.g. image paths)
        // DFSの画像パスは themes や assets のため、適宜調整可能ですが、
        // 基本的にはマークダウン内の記述に準拠します。
        
        let parsedHtml = marked.parse(markdownText);
        
        // Wrap tables in a div for responsive scrolling
        parsedHtml = parsedHtml.replace(/<table>/g, '<div class="table-responsive"><table>');
        parsedHtml = parsedHtml.replace(/<\/table>/g, '</table></div>');
        
        docContent.innerHTML = parsedHtml;
      } else {
        docContent.innerHTML = `<pre>${markdownText}</pre>`;
      }
      
      // Show content
      loader.style.display = 'none';
      docContent.style.display = 'block';
      
      // Scroll to top of content
      window.scrollTo({ top: 0, behavior: 'instant' });
      
    } catch (error) {
      console.error('Error loading markdown:', error);
      loader.style.display = 'none';
      errorContainer.style.display = 'block';
      errorMsg.textContent = `エラー内容: ${error.message}`;
    }
  }

  // Handle Hash Navigation
  function handleHashRoute() {
    const hash = window.location.hash.substring(1); // Remove '#'
    let targetItem = null;
    
    if (hash) {
      targetItem = document.querySelector(`.docs-menu-item[href="#${hash}"]`);
    }
    
    // Fallback to first item (concept) if hash not found
    if (!targetItem && menuItems.length > 0) {
      targetItem = menuItems[0];
    }
    
    if (targetItem) {
      const filePath = targetItem.getAttribute('data-file');
      const hashName = targetItem.getAttribute('href').substring(1);
      loadDocument(filePath, hashName);
    }
  }

  // Event Listeners for menu items
  menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
      // Close mobile sidebar on item selection
      sidebar.classList.remove('open');
      sidebarOverlay.classList.remove('active');
      
      // Let hashchange event handle the loading
    });
  });

  // Listen to hash changes (supports browser back/forward)
  window.addEventListener('hashchange', handleHashRoute);

  // Mobile sidebar toggle
  if (sidebarToggle && sidebar && sidebarOverlay) {
    const toggleSidebar = () => {
      sidebar.classList.toggle('open');
      sidebarOverlay.classList.toggle('active');
    };
    
    sidebarToggle.addEventListener('click', toggleSidebar);
    sidebarOverlay.addEventListener('click', toggleSidebar);
  }

  // Retry loading
  if (retryBtn) {
    retryBtn.addEventListener('click', handleHashRoute);
  }

  // Initial Route Check
  handleHashRoute();
});
