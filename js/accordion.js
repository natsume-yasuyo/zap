
document.addEventListener('DOMContentLoaded', () => {
    const headers = document.querySelectorAll('.p-recruitment__accordion-header');

    // Function to set the height for the initially open panel
    const setInitialHeight = () => {
      const activeHeader = document.querySelector('.p-recruitment__accordion-header.is-active');
      if (activeHeader) {
        const activePanel = activeHeader.nextElementSibling;
        if (activePanel) {
          activePanel.style.maxHeight = activePanel.scrollHeight + 'px';
        }
      }
    };

    headers.forEach(header => {
      header.addEventListener('click', () => {
        const clickedPanel = header.nextElementSibling;
        const isAlreadyActive = header.classList.contains('is-active');

        // Close all items first
        headers.forEach(h => {
          h.classList.remove('is-active');
          h.nextElementSibling.style.maxHeight = null;
        });
        
        // If the clicked item wasn't the one already active, open it.
        if (!isAlreadyActive) {
          header.classList.add('is-active');
          clickedPanel.style.maxHeight = clickedPanel.scrollHeight + 'px';
        }
      });
    });
    
    // Call the function to set initial height
    setInitialHeight();
  });