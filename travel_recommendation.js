document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('searchBtn');
    const resetBtn = document.getElementById('resetBtn');
    const searchBar = document.getElementById('searchBar');
    const resultsDiv = document.getElementById('results');
    // Search button click event
    searchBtn.addEventListener('click', () => {
        const keyword = searchBar.value.trim();
        console.log('Search triggered with keyword:', keyword);
        // Implement search logic here
        resultsDiv.innerHTML = `<p>Searching for: <strong>${keyword}</strong></p>`;
    });
    // Reset button click event
    resetBtn.addEventListener('click', () => {
        searchBar.value = '';
        resultsDiv.innerHTML = '';
        console.log('Search cleared');
    });
});
