/**
 * Utility Functions for Cross-Browser Compatibility
 * Provides helper functions that work across different browsers
 */

/**
 * Create an AJAX request object with cross-browser support
 * Tries modern XMLHttpRequest first, then falls back to ActiveX for older IE
 * 
 * @returns {XMLHttpRequest|null} AJAX request object or null if creation fails
 */
function createRequest() {
  try {
    // Modern browsers (and IE7+)
    request = new XMLHttpRequest();
  } catch (tryMS) {
    try {
      // IE 6
      request = new ActiveXObject("Msxml2.XMLHTTP");
    } catch (otherMS) {
      try {
        // IE 5
        request = new ActiveXObject("Microsoft.XMLHTTP");
      } catch (failed) {
        // Unable to create request
        request = null;
      }
    }
  }	
  return request;
}

/**
 * Get the element that triggered an event with cross-browser support
 * Handles differences between IE and standard DOM events
 * 
 * @param {Event} e - The event object
 * @returns {HTMLElement} The element that triggered the event
 */
function getActivatedObject(e) {
  var obj;
  if (!e) {
    // Early versions of IE (no event parameter)
    obj = window.event.srcElement;
  } else if (e.srcElement) {
    // IE 7 or later
    obj = e.srcElement;
  } else {
    // DOM Level 2 browsers (modern browsers)
    obj = e.target;
  }
  return obj;
}

/**
 * Attach an event handler to an element with cross-browser support
 * Uses attachEvent for older IE, addEventListener for modern browsers
 * 
 * @param {HTMLElement} obj - The element to attach the handler to
 * @param {string} eventName - The name of the event (without 'on' prefix)
 * @param {Function} handler - The event handler function
 */
function addEventHandler(obj, eventName, handler) {
  if (document.attachEvent) {
    // IE 8 and earlier
    obj.attachEvent("on" + eventName, handler);
  } else if (document.addEventListener) {
    // Modern browsers
    obj.addEventListener(eventName, handler, false);
  }
}
