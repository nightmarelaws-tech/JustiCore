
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
    
    
    //This is for the activity list on the index.html page. It reads tasks from localStorage and displays the 5 most recent ones, or a message if there are no tasks yet.

  // Only run this block if the activity list element exists
    if ($('#activityList').length) {

        // Read tasks from localStorage (tasks.js saves them here)
        const stored = localStorage.getItem('justicore_tasks');

        // Parse JSON string back into an array, or use empty array
        const tasks = stored ? JSON.parse(stored) : [];

        if (tasks.length === 0) {
            // No tasks yet/show helpful empty state message
            $('#activityList').append(
                $('<li>')
                    .addClass('list-group-item text-center text-muted fst-italic')
                    .text('No activity yet. Add your first task on the Tasks page!')
            );
        } else {
            // Show the 5 most recent tasks (slice from end of array)
            const recent = tasks.slice(-5).reverse();

            // Loop through each recent task and build a list item
            $.each(recent, function (index, task) {

                // Choose icon based on task status
                const icon = task.status === 'Completed'
                    ? '<i class="bi bi-check-circle-fill text-success me-2"></i>'
                    : '<i class="bi bi-clock-fill text-warning me-2"></i>';

                // Build the list item using jQuery
                const $item = $('<li>')
                    .addClass('list-group-item d-flex justify-content-between align-items-center')
                    .html(icon + '<strong>' + task.name + '</strong>')
                    .append(
                        $('<span>')
                            .addClass('badge')
                            .addClass(task.status === 'Completed' ? 'bg-success' : 'bg-warning text-dark')
                            .text(task.status)
                    );

                // Append item to the activity list
                $('#activityList').append($item);
            });
        }
    }

    
/* =================================================
        MOTIVATIONAL QUOTE —used GitHub Raw JSON

       
       We fetch a large JSON file of quotes hosted on
       GitHub (raw.githubusercontent.com) using $.ajax().

       On success we filter the results to only show
       quotes that mention justice, law, truth, wisdom,
       or rights — keeping content relevant to Justicore.

       If no matching quote is found or the call fails,
       we fall back to our own curated legal quotes array.
       ================================================= */

    // randomly selected legal quotes to show if GitHub fetch fails
    const legalQuotes = [
        { quote: "Justice delayed is justice denied.", author: "William E. Gladstone" },
        { quote: "The law is reason, free from passion.", author: "Aristotle" },
        { quote: "Injustice anywhere is a threat to justice everywhere.", author: "Martin Luther King Jr." },
        { quote: "It is better that ten guilty persons escape than one innocent suffer.", author: "William Blackstone" },
        { quote: "The arc of the moral universe is long, but it bends toward justice.", author: "Martin Luther King Jr." },
        { quote: "Justice is the constant and perpetual will to give every man his due.", author: "Justinian I" },
        { quote: "Wherever law ends, tyranny begins.", author: "John Locke" },
        { quote: "The first duty of society is justice.", author: "Alexander Hamilton" },
        { quote: "The law must be stable, but it must not stand still.", author: "Roscoe Pound" },
        { quote: "Without justice, courage is weak.", author: "Benjamin Franklin" }
    ];

    // Keywords we look for in quotes to keep them relevant
    // Any quote containing one of these words will be shown
    const legalKeywords = [
        'justice', 'law', 'truth', 'wisdom', 'right',
        'freedom', 'courage', 'principle', 'duty', 'honour', 'honor'
    ];


    // Main fetch function — fetches quotes JSON from GitHub raw
    function fetchQuote() {

        // Show loading state while request is in flight
        $('#quoteText').text('Loading quote...');
        $('#quoteAuthor').text('');

        // $.ajax() fetches the full quotes JSON from GitHub
        // raw.githubusercontent.com is accessible from any browser so i was able to implement it
        $.ajax({
            url     : 'https://raw.githubusercontent.com/JamesFT/Database-Quotes-JSON/master/quotes.json',
            type    : 'GET',
            dataType: 'json',

            // we received the full array of quotes
            success: function (data) {

                // Filter quotes — only keep ones containing legal keywords
                const filtered = $.grep(data, function (item) {
                    const text = (item.quoteText + ' ' + item.quoteAuthor).toLowerCase();

                    // $.grep keeps the item if ANY keyword is found in the text
                    return legalKeywords.some(function (keyword) {
                        return text.indexOf(keyword) !== -1;
                    });
                });

                // Pick a random quote from our filtered legal results
                // If filter returned nothing fall back to local array
                if (filtered.length > 0) {
                    const i        = Math.floor(Math.random() * filtered.length);
                    const selected = filtered[i];

                    // Fade out, update text, fade in — jQuery animation
                    $('#quoteText, #quoteAuthor').fadeOut(300, function () {
                        $('#quoteText').text(selected.quoteText);

                        // Some quotes have no author — show 'Unknown' instead
                        const author = selected.quoteAuthor
                            ? '— ' + selected.quoteAuthor
                            : '— Unknown';
                        $('#quoteAuthor').text(author);
                        $('#quoteText, #quoteAuthor').fadeIn(300);
                    });

                } else {
                    // No matching quotes found — use local fallback
                    showLegalQuote();
                }
            },

            // ERROR: GitHub unreachable or JSON failed — use local fallback
            error: function () {
                showLegalQuote();
            }
        });
    }

    // Only run quote logic on pages that have #quoteText (index.html only)
    if ($('#quoteText').length) {

        // Fetch a quote immediately when the page loads
        fetchQuote();

        // Fetch a new one every time the button is clicked
        $('#newQuoteBtn').on('click', function () {
            fetchQuote();
        });
    }
})