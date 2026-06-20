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


    /*
   PRIORITY BADGE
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
function renderTasks() {
    // Get all tasks from storage
    const tasks = loadTasks();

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
            '<td>' 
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

// Render tasks when page loads
renderTasks();











});// END $(function(){})