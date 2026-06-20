/*Reads tasks from localStorage and
   draws 3 charts using Chart.js library. */

$(function () {

    // Read tasks from localStorage — same key as tasks.js
    const stored = localStorage.getItem('justicore_tasks');
    const tasks  = stored ? JSON.parse(stored) : [];

    // If no tasks exist show warning and stop
    if (tasks.length === 0) {
        $('#noDataMessage').removeClass('d-none');
        return;
    }

    // Gold accent colour used across all charts
    const gold = '#c9a84c';

    /* CHART 1 — Completed vs Pending (Bar chart)
       Counts how many tasks are completed vs pending. */
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pending   = tasks.length - completed;

    new Chart($('#statusChart')[0], {
        type: 'bar',
        data: {
            labels: ['Completed', 'Pending'],
            datasets: [{
                label: 'Tasks',
                data : [completed, pending],
                backgroundColor: ['#198754', '#ffc107']
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } }
        }
    });


    /*CHART 2 — Tasks by Priority (Pie chart)
       Counts how many tasks are High/Medium/Low. */
    const high   = tasks.filter(t => t.priority === 'High').length;
    const medium = tasks.filter(t => t.priority === 'Medium').length;
    const low    = tasks.filter(t => t.priority === 'Low').length;

    new Chart($('#priorityChart')[0], {
        type: 'pie',
        data: {
            labels: ['High', 'Medium', 'Low'],
            datasets: [{
                data: [high, medium, low],
                backgroundColor: ['#dc3545', '#ffc107', '#198754']
            }]
        },
        options: { responsive: true }
    });


    /*CHART 3 — Tasks per Lawyer (Bar chart)
    Counts how many tasks each lawyer has.*/
    const lawyers = ['Saul Goodman', 'Kim Wexler', 'Chuck McGill', 'Howard Hamlin'];

    // For each lawyer count how many tasks are assigned to them
    const lawyerCounts = lawyers.map(function (lawyer) {
        return tasks.filter(t => t.assigned === lawyer).length;
    });

    new Chart($('#lawyerChart')[0], {
        type: 'bar',
        data: {
            labels: lawyers,
            datasets: [{
                label: 'Tasks Assigned',
                data : lawyerCounts,
                backgroundColor: gold
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } }
        }
    });
    function isDarkMode() {
    return $('body').hasClass('dark-mode');
}

// Get text color based on mode
function getTextColor() {
    return isDarkMode() ? '#e8e8e8' : '#1a2744';
}

// Get grid color based on mode
function getGridColor() {
    return isDarkMode() ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
}

}); // END $(function(){})