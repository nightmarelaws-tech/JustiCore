
$(function () {

    /* =================================================
       1. DARK MODE
       
       - On page load, check localStorage for saved preference
       - If 'darkMode' === 'enabled', adds the class to <body>
       - When toggle button is clicked, flip the class
         and save the new preference to localStorage
       - Because all pages load this file and check
         localStorage, dark mode persists across pages
       ================================================= */

    // Reads the saved dark mode preference from localStorage
    const savedMode = localStorage.getItem('darkMode');

    // Applies dark mode immediately if it was previously enabled
    if (savedMode === 'enabled') {
        $('body').addClass('dark-mode');
        // Swap icon to sun (so user can switch back to light)
        $('#darkModeToggle i').removeClass('bi-moon-fill').addClass('bi-sun-fill');
    }

    // Listens for clicks on the dark mode toggle button
    $('#darkModeToggle').on('click', function () {

        // toggleClass adds the class if missing, removes it if present
        $('body').toggleClass('dark-mode');

        // Check if dark mode is now ON or OFF
        if ($('body').hasClass('dark-mode')) {
            // Dark mode just turned ON — save and update icon
            localStorage.setItem('darkMode', 'enabled');
            $(this).find('i').removeClass('bi-moon-fill').addClass('bi-sun-fill');
        } else {
            // Dark mode just turned OFF — save and update icon
            localStorage.setItem('darkMode', 'disabled');
            $(this).find('i').removeClass('bi-sun-fill').addClass('bi-moon-fill');
        }
    });
})