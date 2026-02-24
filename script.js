//DOM selectors 
let currentTab = "All"; 

const jobsContainer = document.getElementById("jobs-container");
const emptyState = document.getElementById("empty-state");
const tabButtons = document.querySelectorAll(".tab-btn");


//render function 
function renderJobs() {
    const allCardsArray = Array.from(document.querySelectorAll(".job-card"));
    
    const interviewCards = allCardsArray.filter(function(card) {
        return card.getAttribute("data-status") === "Interview";
    });
    
    const rejectedCards = allCardsArray.filter(function(card) {
        return card.getAttribute("data-status") === "Rejected";
    });

    // dashboard update 
    document.getElementById("dashboard-total").innerText = allCardsArray.length;
    document.getElementById("dashboard-interview").innerText = interviewCards.length;
    document.getElementById("dashboard-rejected").innerText = rejectedCards.length;

        const cardsToShow = allCardsArray.filter(function(card) {
        const status = card.getAttribute("data-status");
        if (currentTab === "All") {
            return true; 
        } else {
            return currentTab === status; 
        }
    });

    // card show / hide 
    allCardsArray.forEach(function(card) {
        if (cardsToShow.includes(card)) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }
    });

    // title satuts update 
    document.getElementById("tab-jobs-count").innerText = cardsToShow.length;
    if (cardsToShow.length === 0) {
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
    }
}


// event listener for tab buttons
tabButtons.forEach(function(button) {
    button.addEventListener("click", function(event) {
        currentTab = event.target.getAttribute("data-tab");

        // button color change 
        tabButtons.forEach(function(btn) {
            btn.classList.remove("bg-blue-500", "text-white");
            btn.classList.add("bg-gray-100", "text-gray-600");
        });
        event.target.classList.remove("bg-gray-100", "text-gray-600");
        event.target.classList.add("bg-blue-500", "text-white");

        renderJobs(); 
    });
});


jobsContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("action-btn")) {
        const action = event.target.getAttribute("data-action"); 
        const card = event.target.closest(".job-card"); 
        
        card.setAttribute("data-status", action);

        const badge = card.querySelector(".status-badge");
        badge.innerText = action;
        
        if (action === "Interview") {
            badge.className = "status-badge inline-block px-3 py-1 text-xs font-bold rounded mb-4 uppercase tracking-wider bg-green-100 text-green-800";
        } else if (action === "Rejected") {
            badge.className = "status-badge inline-block px-3 py-1 text-xs font-bold rounded mb-4 uppercase tracking-wider bg-red-100 text-red-800";
        }

        renderJobs(); 
    }

    if (event.target.closest(".delete-btn")) {
        const card = event.target.closest(".job-card"); 
        card.remove(); 
       renderJobs(); 
    }
});
renderJobs();