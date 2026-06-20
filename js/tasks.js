/* Task Management Functions */

$(function () {

    // Storage key — one constant so we never mistype it
    const STORAGE_KEY = 'justicore_tasks';

    // Load tasks from localStorage
    function loadTasks() {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    }

    // Save tasks array to localStorage
    function saveTasks(tasks) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }


/* Updates the 3 counter cards at the top of the page */
    function updateSummary(tasks) {
        const total     = tasks.length;
        const completed = tasks.filter(t => t.status === 'Completed').length;
        const pending   = total - completed;

        $('#totalCount').text(total);
        $('#pendingCount').text(pending);
        $('#completedCount').text(completed);
    }
    
    // Run on page load so counters show saved data immediately
    updateSummary(loadTasks());


    /*PRIORITY BADGE
   Returns colour coded badge HTML based on priority. */
function getPriorityBadge(priority) {
    // Map priority levels to Bootstrap colours
    const colours = { 
        'High': 'danger', 
        'Medium': 'warning text-dark', 
        'Low': 'success' 
    };
    // Return the badge HTML, use secondary if priority not found
    return '<span class="badge bg-' + (colours[priority] || 'secondary') + '">' + priority + '</span>';
}

/* Builds the full table from the tasks array.
   Called on load and after every change. */
function renderTasks(tasks) {

    // Clear the table body before adding new rows
    $('#taskTableBody').empty();

    // If no tasks, show message and hide table
    if (tasks.length === 0) {
        $('#noTasksMessage').removeClass('d-none');
        $('#taskTable').addClass('d-none');
        updateSummary(tasks);
        return; // Stop here
    }

    // We have tasks - show table, hide message
    $('#noTasksMessage').addClass('d-none');
    $('#taskTable').removeClass('d-none');

    // Loop through each task and create a row
    $.each(tasks, function (i, task) {
        // Strike through name if task is completed
        const nameDisplay = task.status === 'Completed'
            ? '<s>' + task.name + '</s>' 
            : task.name;

        // Create status badge
        const statusBadge = task.status === 'Completed'
            ? '<span class="badge bg-success">Completed</span>'
            : '<span class="badge bg-warning text-dark">Pending</span>';

        // Create table row with data-id attribute
        const $row = $('<tr>')
            .attr('data-id', task.id)
            .addClass(task.status === 'Completed' ? 'task-completed-row' : '');

        // Build the row HTML
        $row.html(
            // Column with Task name & description
            '<td>' + nameDisplay +
            '<br><small class="text-muted">' + task.description + '</small></td>' +
            // Column with the Assigned lawyer
            '<td>' + task.assigned + '</td>' +
            // Column with the Due date
            '<td>' + task.dueDate + '</td>' +
            // Column with the Priority badge (colored)
            '<td>' + getPriorityBadge(task.priority) + '</td>' +
            // Column with the Status badge
            '<td>' + statusBadge + '</td>' +
            // Column with the Action buttons
            '<td>' +
                // Complete button - only if task is NOT completed
                (task.status !== 'Completed'
                    ? '<button class="btn btn-sm btn-success me-1 btn-complete" data-id="' + task.id + '" aria-label="Complete"><i class="bi bi-check-lg"></i></button>'
                    : '') +
                // Edit button - always shown
                '<button class="btn btn-sm btn-warning me-1 btn-edit" data-id="' + task.id + '" aria-label="Edit"><i class="bi bi-pencil"></i></button>' +
                // Delete button - always shown
                '<button class="btn btn-sm btn-danger btn-delete" data-id="' + task.id + '" aria-label="Delete"><i class="bi bi-trash"></i></button>' +
            '</td>'
        );

        // Add the row to the table body
        $('#taskTableBody').append($row);
    });

    // Update the summary counters
    updateSummary(tasks);
}

/*Complete task */
    $('#taskTableBody').on('click', '.btn-complete', function () {
        const id    = parseInt($(this).data('id'));
        const tasks = loadTasks();
        const index = tasks.findIndex(t => t.id === id);
        if (index !== -1) {
            tasks[index].status = 'Completed';
            saveTasks(tasks);
            renderTasks();
        }
    });

    /* DELETE TASK --- filter() returns new array without deleted task. */
    $('#taskTableBody').on('click', '.btn-delete', function () {
        const id      = parseInt($(this).data('id'));
        const updated = loadTasks().filter(t => t.id !== id);
        saveTasks(updated);
        renderTasks();
    });

    /* EDIT TASK---Pre-fills the form with the task current data.*/
    $('#taskTableBody').on('click', '.btn-edit', function () {
        const id   = parseInt($(this).data('id'));
        const task = loadTasks().find(t => t.id === id);
        if (!task) return;

        // Fill form fields with existing task data
        $('#taskName').val(task.name);
        $('#taskAssigned').val(task.assigned);
        $('#taskDescription').val(task.description);
        $('#taskDueDate').val(task.dueDate);
        $('#taskPriority').val(task.priority);

        // Store id on form so submit knows to edit not add
        $('#taskForm').data('editId', task.id);

        // Switch to edit mode UI
        $('#formTitle').html('<i class="bi bi-pencil text-accent me-2"></i>Edit Task');
        $('#taskSubmitBtn').html('<i class="bi bi-save me-2"></i>Save Changes');
        $('#cancelEditBtn').removeClass('d-none');

        // Scroll up to form smoothly
        $('html, body').animate({
            scrollTop: $('#task-form-section').offset().top - 80
        }, 400);
    });
    /* checks every field before adding or editing and returns true if all fields pass and false if any fail.*/
      
    function validateForm() {
        let isValid = true;

        // Clear previous errors first
        $('.form-control, .form-select').removeClass('is-invalid');
        $('.invalid-feedback').text('');

        const name        = $('#taskName').val().trim();
        const assigned    = $('#taskAssigned').val();
        const description = $('#taskDescription').val().trim();
        const dueDate     = $('#taskDueDate').val();
        const priority    = $('#taskPriority').val();

        if (!name || name.length < 3) {
            $('#taskName').addClass('is-invalid');
            $('#taskNameError').text('Task name must be at least 3 characters.');
            isValid = false;
        }
        if (!assigned) {
            $('#taskAssigned').addClass('is-invalid');
            $('#taskAssignedError').text('Please assign this task to a lawyer.');
            isValid = false;
        }
        if (!description) {
            $('#taskDescription').addClass('is-invalid');
            $('#taskDescError').text('Please enter a description.');
            isValid = false;
        }
        if (!dueDate) {
            $('#taskDueDate').addClass('is-invalid');
            $('#taskDateError').text('Please select a due date.');
            isValid = false;
        }
        if (!priority) {
            $('#taskPriority').addClass('is-invalid');
            $('#taskPriorityError').text('Please select a priority level.');
            isValid = false;
        }

        return isValid;
    }

    /* reset form clears all fields and returns into add mode */
    function resetForm() {
        $('#taskForm')[0].reset();
        $('.form-control, .form-select').removeClass('is-invalid is-valid');
        $('#taskForm').removeData('editId');
        $('#formTitle').html('<i class="bi bi-plus-circle text-accent me-2"></i>Add New Task');
        $('#taskSubmitBtn').html('<i class="bi bi-plus-circle me-2"></i>Add Task');
        $('#cancelEditBtn').addClass('d-none');
    }

    /* 
       FORM SUBMIT — ADD OR EDIT TASK*/
       /*Takes from the submit event.*/
       /*If form has editId stored it updates the existing task.*/
       /*If no editId it creates a brand new task.*/
    $('#taskForm').on('submit', function (e) {
        // Stop browser from reloading the page
        e.preventDefault();

        // Stop if any field fails validation
        if (!validateForm()) return;

        const tasks  = loadTasks();
        const editId = $(this).data('editId');

        // Read all field values
        const taskData = {
            name       : $('#taskName').val().trim(),
            assigned   : $('#taskAssigned').val(),
            description: $('#taskDescription').val().trim(),
            dueDate    : $('#taskDueDate').val(),
            priority   : $('#taskPriority').val()
        };

        if (editId) {
            // EDIT MODE — find and update the existing task
            const index = tasks.findIndex(t => t.id === editId);
            if (index !== -1) tasks[index] = { ...tasks[index], ...taskData };
        } else {
            // ADD MODE — creates new task with unique id
            // Date.now() gives a unique number based on current time
            tasks.push({ id: Date.now(), status: 'Pending', ...taskData });
        }

        saveTasks(tasks);
        renderTasks();
        resetForm();
    });

    /* Cancel edit button — go back to Add mode */
    $('#cancelEditBtn').on('click', function () {
        resetForm();
    });


    function renderTasks() {
        const tasks = loadTasks();

        // Read filter/sort values — default to All/newest
        const statusFilter   = $('#filterStatus').val()   || 'All';
        const priorityFilter = $('#filterPriority').val() || 'All';
        const sortValue      = $('#sortBy').val()         || 'newest';

        // STEP 1: Filter tasks
        let filtered = tasks.filter(function (task) {
            const statusMatch   = statusFilter   === 'All' || task.status   === statusFilter;
            const priorityMatch = priorityFilter === 'All' || task.priority === priorityFilter;
            return statusMatch && priorityMatch;
        });

        // STEP 2: Sort filtered tasks
        filtered.sort(function (a, b) {
            if      (sortValue === 'name')    return a.name.localeCompare(b.name);
            else if (sortValue === 'dueDate') return new Date(a.dueDate) - new Date(b.dueDate);
            else if (sortValue === 'oldest')  return a.id - b.id;
            else                              return b.id - a.id;
        });

        // STEP 3: Clear table
        $('#taskTableBody').empty();

        // No results — show empty message
        if (filtered.length === 0) {
            $('#noTasksMessage').removeClass('d-none');
            $('#taskTable').addClass('d-none');
            updateSummary(tasks);
            return;
        }

        // Results exist — show table
        $('#noTasksMessage').addClass('d-none');
        $('#taskTable').removeClass('d-none');

        // STEP 4: Build one row per task
        $.each(filtered, function (i, task) {
            const nameDisplay = task.status === 'Completed'
                ? '<s>' + task.name + '</s>' : task.name;

            const statusBadge = task.status === 'Completed'
                ? '<span class="badge bg-success">Completed</span>'
                : '<span class="badge bg-warning text-dark">Pending</span>';

            const $row = $('<tr>')
                .attr('data-id', task.id)
                .addClass(task.status === 'Completed' ? 'task-completed-row' : '');

            $row.html(
                '<td>' + nameDisplay +
                '<br><small class="text-muted">' + task.description + '</small></td>' +
                '<td>' + task.assigned + '</td>' +
                '<td>' + task.dueDate  + '</td>' +
                '<td>' + getPriorityBadge(task.priority) + '</td>' +
                '<td>' + statusBadge + '</td>' +
                '<td>' +
                    (task.status !== 'Completed'
                        ? '<button class="btn btn-sm btn-success me-1 btn-complete" data-id="' + task.id + '" aria-label="Complete"><i class="bi bi-check-lg"></i></button>'
                        : '') +
                    '<button class="btn btn-sm btn-warning me-1 btn-edit" data-id="' + task.id + '" aria-label="Edit"><i class="bi bi-pencil"></i></button>' +
                    '<button class="btn btn-sm btn-danger btn-delete" data-id="' + task.id + '" aria-label="Delete"><i class="bi bi-trash"></i></button>' +
                '</td>'
            );

            $('#taskTableBody').append($row);
        });

        // STEP 5: Update summary counters
        updateSummary(tasks);
    }

    /* Filter/sort dropdowns — re-render on any change */
    $('#filterStatus, #filterPriority, #sortBy').on('change', function () {
        renderTasks();
    });

    /* Reset filters back to default */
    $('#resetFilters').on('click', function () {
        $('#filterStatus').val('All');
        $('#filterPriority').val('All');
        $('#sortBy').val('newest');
        renderTasks();
    });

    

    function renderTasks() {
        const tasks          = loadTasks();
        const statusFilter   = $('#filterStatus').val()   || 'All';
        const priorityFilter = $('#filterPriority').val() || 'All';
        const sortValue      = $('#sortBy').val()         || 'newest';

        // Filter tasks based on selected dropdowns
        let filtered = tasks.filter(function (task) {
            const statusMatch   = statusFilter   === 'All' || task.status   === statusFilter;
            const priorityMatch = priorityFilter === 'All' || task.priority === priorityFilter;
            return statusMatch && priorityMatch;
        });

        // Sort the filtered results
        filtered.sort(function (a, b) {
            if      (sortValue === 'name')    return a.name.localeCompare(b.name);
            else if (sortValue === 'dueDate') return new Date(a.dueDate) - new Date(b.dueDate);
            else if (sortValue === 'oldest')  return a.id - b.id;
            else                              return b.id - a.id;
        });

        $('#taskTableBody').empty();

        if (filtered.length === 0) {
            $('#noTasksMessage').removeClass('d-none');
            $('#taskTable').addClass('d-none');
            updateSummary(tasks);
            return;
        }

        $('#noTasksMessage').addClass('d-none');
        $('#taskTable').removeClass('d-none');

        $.each(filtered, function (i, task) {
            const nameDisplay = task.status === 'Completed'
                ? '<s>' + task.name + '</s>' : task.name;
            const statusBadge = task.status === 'Completed'
                ? '<span class="badge bg-success">Completed</span>'
                : '<span class="badge bg-warning text-dark">Pending</span>';

            const $row = $('<tr>')
                .attr('data-id', task.id)
                .addClass(task.status === 'Completed' ? 'task-completed-row' : '');

            $row.html(
                '<td>' + nameDisplay +
                '<br><small class="text-muted">' + task.description + '</small></td>' +
                '<td>' + task.assigned + '</td>' +
                '<td>' + task.dueDate  + '</td>' +
                '<td>' + getPriorityBadge(task.priority) + '</td>' +
                '<td>' + statusBadge + '</td>' +
                '<td>' +
                    (task.status !== 'Completed'
                        ? '<button class="btn btn-sm btn-success me-1 btn-complete" data-id="' + task.id + '" aria-label="Complete"><i class="bi bi-check-lg"></i></button>'
                        : '') +
                    '<button class="btn btn-sm btn-warning me-1 btn-edit" data-id="' + task.id + '" aria-label="Edit"><i class="bi bi-pencil"></i></button>' +
                    '<button class="btn btn-sm btn-danger btn-delete" data-id="' + task.id + '" aria-label="Delete"><i class="bi bi-trash"></i></button>' +
                '</td>'
            );

            $('#taskTableBody').append($row);
        });

        updateSummary(tasks);
    }
    renderTasks();



canceledit



// Render tasks when page loads
renderTasks();











});// END $(function(){})