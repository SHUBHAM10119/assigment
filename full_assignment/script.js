// script.js

// 1. Journey Board Toggle Logic
function toggleJourneyBoard() {
    const board = document.getElementById('journeyBoard');
    const contentArea = document.getElementById('mainContent');
    const arrow = document.getElementById('jb-arrow');

    // Toggle class
    board.classList.toggle('collapsed');
    contentArea.classList.toggle('full-width');

    // Change Arrow direction
    if (board.classList.contains('collapsed')) {
        arrow.innerHTML = '&rarr;'; // Right Arrow
    } else {
        arrow.innerHTML = '&larr;'; // Left Arrow
    }
}

// 2. Data for the Assets (Task 2 Requirement)
const taskData = {
    "title": "Technical Project Management",
    "assets": [
        {
            "title": "Technical Project Management",
            "desc": "Story of Alignment Scope of Agility Specific Accountable Staggering Approach",
            "type": "video",
            "url": "https://www.youtube.com/embed/Ti2dB5rQBSw"
        },
        {
            "title": "Threadbuild",
            "desc": "Watch the video and threadbuild, and jot out key threads while watching the video",
            "type": "threadbuilder"
        },
        {
            "title": "Structure your pointers",
            "desc": "Write a 400-500 word article to explain your threadbuild capabilities.",
            "type": "article"
        }
    ]
};

// 3. Dynamic Rendering Logic (Runs only on project.html)
document.addEventListener('DOMContentLoaded', () => {
    // Check if we are on the project page by looking for the container
    const assetsContainer = document.getElementById('assetsContainer');
    
    if (assetsContainer) {
        taskData.assets.forEach(asset => {
            const card = document.createElement('div');
            card.className = 'asset-card';
            
            let contentHTML = '';

            if(asset.type === 'video') {
                contentHTML = `<iframe src="${asset.url}" allowfullscreen></iframe>`;
            } else if (asset.type === 'threadbuilder') {
                contentHTML = `
                    <label style="font-weight:bold; display:block; margin-bottom:10px;">Thread A</label>
                    <div style="display:flex; gap:10px; margin-bottom:10px;">
                        <textarea style="height:80px;" placeholder="Sub thread 1"></textarea>
                        <textarea style="height:80px;" placeholder="Sub Interpretation 1"></textarea>
                    </div>
                    <button class="btn-primary" style="font-size:12px; padding:5px 10px;">+ Sub-thread</button>
                    <textarea style="height:80px; margin-top:15px;" placeholder="Summary for Thread A"></textarea>
                `;
            } else if (asset.type === 'article') {
                contentHTML = `
                    <label style="font-weight:bold; font-size:14px;">Title</label>
                    <input type="text" class="login-input" style="margin-bottom:15px;">
                    <label style="font-weight:bold; font-size:14px;">Content</label>
                    <textarea rows="8"></textarea>
                `;
            }

            card.innerHTML = `
                <div class="asset-header">
                    ${asset.title}
                    <span class="info-icon">i</span>
                </div>
                <div class="asset-desc">
                    <strong>Description:</strong> ${asset.desc}
                </div>
                <div class="asset-body">
                    ${contentHTML}
                </div>
            `;

            assetsContainer.appendChild(card);
        });
    }
});