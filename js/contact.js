$(function () {

    /* Character counter for message that updates the counter below the textarea as the user types so they know how much space is left. */
    $('#contactMessage').on('input', function () {
        // Get current length of text in the textarea
        const length = $(this).val().length;
        // Update the counter display
        $('#charCount').text(length);
    });
    /* shows success message when the form is submitted and all fields are valid. It also resets the form and scrolls to the success message. */
    $('#contactForm').on('submit', function (e) {

        // Prevent the browser from reloading the page
        e.preventDefault();

        // Read values from each field using jQuery .val()
        // .trim() removes accidental spaces at start and end
        const name    = $('#contactName').val().trim();
        const email   = $('#contactEmail').val().trim();
        const subject = $('#contactSubject').val().trim();
        const message = $('#contactMessage').val().trim();

        // Track whether everything is valid
        let isValid = true;

        // --- Clear all previous errors first ---
        // This resets the form before running checks again
        $('.form-control').removeClass('is-invalid');
        $('.invalid-feedback').text('');


        /* ---- VALIDATE: Name ---- */
        if (name === '') {
            $('#contactName').addClass('is-invalid');
            $('#nameError').text('Please enter your full name.');
            isValid = false;
        } else if (name.length < 5) {
            $('#contactName').addClass('is-invalid');
            $('#nameError').text('Name must be at least 5 characters.');
            isValid = false;
            } else if (name.length > 60) {
                $('#contactName').addClass('is-invalid');
                $('#nameError').text('Name is too long (max 60 characters).');
                isValid = false;
            } else if (name.indexOf(' ') === -1) {
        // No space found - means no last name
                $('#contactName').addClass('is-invalid');
                $('#nameError').text('Please enter both first and last name (use a space).');
                isValid = false;
            }


        /* ---- VALIDATE: Email ---- */
        // Simple regex checks for: something@something.something
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            $('#contactEmail').addClass('is-invalid');
            $('#emailError').text('Please enter your email address.');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            // Format is wrong — show format hint
            $('#contactEmail').addClass('is-invalid');
            $('#emailError').text('Please enter a valid email (e.g. name@example.com).');
            isValid = false;
        }


        /* ---- VALIDATE: Subject ---- */
        if (subject === '') {
            $('#contactSubject').addClass('is-invalid');
            $('#subjectError').text('Please enter a subject.');
            isValid = false;
        } else if (subject.length < 10) {
            $('#contactSubject').addClass('is-invalid');
            $('#subjectError').text('Subject must be at least 10 characters.');
            isValid = false;
        }


        /* ---- VALIDATE: Message ---- */
        if (message === '') {
            $('#contactMessage').addClass('is-invalid');
            $('#messageError').text('Please enter your message.');
            isValid = false;
        } else if (message.length < 30) {
            $('#contactMessage').addClass('is-invalid');
            $('#messageError').text('Message must be at least 30 characters.');
            isValid = false;
        }


        /* -- IF ALL VALID: show success ---- */
        if (isValid) {

            // Put the user's name in the success message
            $('#successName').text(name);

            // Show the success message (remove d-none to make it visible)
            // jQuery fadeIn  for better look
            $('#successMessage').removeClass('d-none').hide().fadeIn(500);

            // Reset the form fields back to empty
            $('#contactForm')[0].reset();

            // Reset character counter back to 0
            $('#charCount').text('0');

            // Scroll the page smoothly down to the success message
            $('html, body').animate({
                scrollTop: $('#successMessage').offset().top - 100
            }, 500);
        }
    });

});