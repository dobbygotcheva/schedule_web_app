/**
 * Yoga for Programmers - Schedule Management
 * Handles tab navigation, content loading, and user interactions
 */

// Initialize page on load
window.onload = initPage;

// Global state tracking
var welcomePaneShowing = true;  // Track if welcome pane is currently shown
var request;                     // Global AJAX request object

/**
 * Initialize the page and set up event handlers
 * Called automatically when the page loads
 */
function initPage() {
  // Set up tab click handlers
  var schedulePane = document.getElementById("schedulePane");
  addEventHandler(schedulePane, "click", showTab);

  // Set up navigation button hover effects
  var navigationDiv = document.getElementById("navigation");
  addEventHandler(navigationDiv, "mouseover", buttonOver);
  addEventHandler(navigationDiv, "mouseout", buttonOut);
  
  // Load welcome content automatically on page load
  var welcomeRequest = createRequest();
  if (welcomeRequest != null) {
    welcomeRequest.onreadystatechange = function() {
      if (welcomeRequest.readyState == 4 && welcomeRequest.status == 200) {
        document.getElementById("content").innerHTML = welcomeRequest.responseText;
      }
    };
    welcomeRequest.open("GET", "welcome.html", true);
    welcomeRequest.send(null);
  }
}

/**
 * Show hint on hover (currently disabled)
 * Kept for potential future use
 */
function showHint(e) {
  // Hints disabled - content stays loaded
}

/**
 * Hide hint on mouse out (currently disabled)
 * Content remains visible instead of clearing
 */
function hideHint(e) {
  // Don't clear content anymore - let the loaded content stay
}

/**
 * Handle tab click events and load corresponding content
 * @param {Event} e - The click event
 */
function showTab(e) {
  var me = getActivatedObject(e);
  var selectedTab = me.title;
  
  // Handle auth navigation links
  if (selectedTab == "login" || selectedTab == "register") {
    // Load auth content directly
    loadAuthContent(selectedTab);
    return;
  }
  
  // Update welcome pane state
  if (selectedTab == "welcome") {
    welcomePaneShowing = true;
  } else {
    welcomePaneShowing = false;
  }

  // Update tab visual states (active/inactive)
  var tabs = document.getElementById("tabs").getElementsByTagName("a");
  for (var i=0; i<tabs.length; i++) { 
    var currentTab = tabs[i];
    if (currentTab.title == selectedTab) {
      currentTab.className = 'active';
    } else {
      currentTab.className = 'inactive';
    }
  }

  // Load content via AJAX
  request = createRequest();
  if (request == null) {
    alert("Unable to create request");
    return;
  }
  request.onreadystatechange = showSchedule;
  request.open("GET", selectedTab + ".html", true);
  request.send(null);
}

/**
 * Load authentication content (login/register)
 */
function loadAuthContent(page) {
  request = createRequest();
  if (request == null) {
    alert("Unable to create request");
    return;
  }
  request.onreadystatechange = function() {
    if (request.readyState == 4 && request.status == 200) {
      document.getElementById("content").innerHTML = request.responseText;
      // Re-initialize auth handlers
      if (typeof initAuth === 'function') {
        initAuth();
      }
    }
  };
  request.open("GET", page + ".html", true);
  request.send(null);
}

/**
 * Display the loaded schedule content
 * Called when AJAX request completes successfully
 */
function showSchedule() {
  if (request.readyState == 4) {
    if (request.status == 200) {
      document.getElementById("content").innerHTML = request.responseText;
    }
  }
}

/**
 * Handle mouse over event for navigation buttons
 * Adds 'active' class for visual feedback
 */
function buttonOver(e) {
  var me = getActivatedObject(e);
  me.className = "active";
}

/**
 * Handle mouse out event for navigation buttons
 * Removes 'active' class when mouse leaves
 */
function buttonOut(e) {
  var me = getActivatedObject(e);
  me.className = "";
}
