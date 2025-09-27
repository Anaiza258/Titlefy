// nav bar 
document.addEventListener('DOMContentLoaded', function () {
    // Get the current full URL
    const currentURL = window.location.href;
  
    // Get all navigation links
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  
    // Loop through the navigation links
    navLinks.forEach(link => {
        // Compare full URL
        if (link.href === currentURL) {
            // Add 'active' class to the matching link
            link.classList.add('active');
        } else {
            // Remove 'active' class from non-matching links
            link.classList.remove('active');
        }
    });
  });
  
  
  
  // expand 
  document.querySelectorAll('.expandable-header').forEach(function(header) {
    header.addEventListener('click', function() {
      var content = this.nextElementSibling;
      content.classList.toggle('show');
    });
  });
  
  
  
  