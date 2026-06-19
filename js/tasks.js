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
});// END $(function(){})