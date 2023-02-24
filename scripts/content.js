let analyzed = false;

function injectUI(summaryText, isError = false) {
  let container = document.getElementById('ai-shopping-assistant-box');
  if (!container) {
    container = document.createElement('div');
    container.id = 'ai-shopping-assistant-box';
    container.style.padding = '15px';
    container.style.margin = '10px 0';
    container.style.borderRadius = '8px';
    container.style.border = '1px solid #ff9900';
    container.style.backgroundColor = '#fffaf0';
    container.style.color = '#111';
    container.style.fontFamily = 'Arial, sans-serif';
    container.style.fontSize = '14px';
    container.style.lineHeight = '1.5';
    container.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';

    const titleTarget = document.getElementById('titleSection') || document.getElementById('title');
    if (titleTarget) {
      titleTarget.insertAdjacentElement('afterend', container);
    } else {
      document.body.prepend(container);
    }
  }

  container.innerHTML = `<h3 style="color: #ff9900; margin:0 0 10px 0; font-size: 16px;">🤖 AI True Verdict</h3>`;
  
  if (isError) {
    container.innerHTML += `<div style="color: red;">${summaryText}</div>`;
  } else {
    const formatted = summaryText
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
    container.innerHTML += `<div>${formatted}</div>`;
  }
}

function scrapeReviews() {
  const reviewElements = document.querySelectorAll('[data-hook="review-body"], .review-text-content');
  if (reviewElements.length === 0) return null;

  let reviews = [];
  reviewElements.forEach(el => {
    const text = el.innerText.trim();
    if (text.length > 20) { 
      reviews.push(text);
    }
  });

  return reviews.slice(0, 20); 
}

function init() {
  if (analyzed) return;
  const reviews = scrapeReviews();
  
  if (reviews && reviews.length > 0) {
    analyzed = true;
    injectUI("<em>Analyzing reviews... ⏳</em>");
    
    chrome.runtime.sendMessage({ action: 'analyzeReviews', reviews: reviews }, (res) => {
      if (res && res.summary) {
        injectUI(res.summary);
      } else {
        injectUI("Error: " + (res?.error || "Unknown"), true);
      }
    });
  }
}

const observer = new MutationObserver((mutations) => {
  if (analyzed) {
    observer.disconnect();
    return;
  }
  if (document.querySelectorAll('[data-hook="review-body"], .review-text-content').length > 0) {
    init();
  }
});

observer.observe(document.body, { childList: true, subtree: true });

window.addEventListener('load', () => {
  setTimeout(init, 1000);
});
