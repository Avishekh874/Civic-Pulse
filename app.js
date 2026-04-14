// Civic Pulse India - Application JavaScript

console.log('Civic Pulse India JavaScript starting to load...');

// Application Data with India-specific information
const appData = {
  sampleIssues: [
    {
      id: 1,
      title: "Waterlogging during monsoon in Gurgaon Sector 42",
      category: "Monsoon Drainage", 
      description: "Heavy waterlogging in Gurgaon Sector 42 during recent monsoon rains is causing major traffic disruptions and making roads impassable for residents.",
      priority: "Critical",
      status: "Under Review",
      location: "Sector 42, Gurgaon, Haryana",
      city: "Gurgaon",
      state: "Haryana",
      reportedBy: "Priya Sharma",
      reportedDate: "2025-09-01",
      aiScore: 92,
      comments: 28,
      taskForceMembers: 45,
      coordinates: [28.4595, 77.0266]
    },
    {
      id: 2,
      title: "Air pollution levels dangerous in Connaught Place",
      category: "Air Pollution",
      description: "Air quality index showing hazardous levels near Connaught Place metro station, affecting thousands of daily commuters and tourists.",
      priority: "Critical", 
      status: "In Progress",
      location: "Connaught Place, New Delhi",
      city: "New Delhi",
      state: "Delhi",
      reportedBy: "Rajesh Kumar",
      reportedDate: "2025-09-10",
      aiScore: 95,
      comments: 67,
      taskForceMembers: 123,
      coordinates: [28.6315, 77.2167]
    },
    {
      id: 3,
      title: "Pothole on Mumbai-Pune Highway near Lonavala",
      category: "Road Infrastructure",
      description: "Large pothole on Mumbai-Pune Expressway near Lonavala toll causing vehicle damage and traffic slowdowns during peak hours.",
      priority: "High",
      status: "Resolved",
      location: "Mumbai-Pune Highway, Lonavala, Maharashtra",
      city: "Lonavala",
      state: "Maharashtra", 
      reportedBy: "Amit Patel",
      reportedDate: "2025-08-28",
      resolvedDate: "2025-09-08",
      aiScore: 78,
      comments: 15,
      taskForceMembers: 12,
      coordinates: [18.7537, 73.4084]
    },
    {
      id: 4,
      title: "Street lights not working in Koramangala 5th Block",
      category: "Public Safety",
      description: "Multiple street lights have been non-functional in Koramangala 5th Block for over 2 weeks, creating safety concerns for residents.",
      priority: "High",
      status: "Reported", 
      location: "Koramangala 5th Block, Bangalore, Karnataka",
      city: "Bangalore",
      state: "Karnataka",
      reportedBy: "Deepa Nair",
      reportedDate: "2025-09-12",
      aiScore: 82,
      comments: 22,
      taskForceMembers: 18,
      coordinates: [12.9352, 77.6245]
    },
    {
      id: 5,
      title: "Garbage collection irregular in T. Nagar",
      category: "Waste Management",
      description: "Garbage collection has been irregular in T. Nagar area for the past month, leading to accumulation and sanitation issues.",
      priority: "Medium",
      status: "In Progress",
      location: "T. Nagar, Chennai, Tamil Nadu",
      city: "Chennai",
      state: "Tamil Nadu",
      reportedBy: "Lakshmi Raman",
      reportedDate: "2025-09-11",
      aiScore: 65,
      comments: 19,
      taskForceMembers: 24,
      coordinates: [13.0418, 80.2341]
    },
    {
      id: 6,
      title: "Traffic signal malfunction at Salt Lake City Center",
      category: "Traffic Management",
      description: "Traffic signal at Salt Lake City Center intersection has been malfunctioning, causing major traffic jams during office hours.",
      priority: "High",
      status: "Under Review",
      location: "Salt Lake City Center, Kolkata, West Bengal",
      city: "Kolkata",
      state: "West Bengal",
      reportedBy: "Sourav Ghosh",
      reportedDate: "2025-09-09",
      aiScore: 88,
      comments: 34,
      taskForceMembers: 29,
      coordinates: [22.5726, 88.3639]
    },
    {
      id: 7,
      title: "Open sewage drain in Banjara Hills Road No. 12",
      category: "Sanitation",
      description: "Open sewage drain overflowing on Banjara Hills Road No. 12 creating health hazards and foul smell for residents.",
      priority: "Critical",
      status: "Reported",
      location: "Banjara Hills, Hyderabad, Telangana",
      city: "Hyderabad",
      state: "Telangana",
      reportedBy: "Vikram Reddy",
      reportedDate: "2025-09-13",
      aiScore: 91,
      comments: 41,
      taskForceMembers: 38,
      coordinates: [17.4065, 78.4772]
    },
    {
      id: 8,
      title: "Illegal construction blocking road in Andheri West",
      category: "Urban Planning",
      description: "Illegal construction activity is blocking half of the road in Andheri West, causing traffic congestion and safety issues.",
      priority: "Medium",
      status: "In Progress",
      location: "Andheri West, Mumbai, Maharashtra",
      city: "Mumbai",
      state: "Maharashtra",
      reportedBy: "Neha Joshi",
      reportedDate: "2025-09-05",
      aiScore: 74,
      comments: 26,
      taskForceMembers: 31,
      coordinates: [19.1136, 72.8697]
    },
    {
      id: 9,
      title: "Power outages frequent in Vaishali Nagar",
      category: "Power Supply",
      description: "Frequent power cuts in Vaishali Nagar area lasting 4-6 hours daily, affecting residents and small businesses.",
      priority: "High",
      status: "Under Review",
      location: "Vaishali Nagar, Jaipur, Rajasthan",
      city: "Jaipur",
      state: "Rajasthan",
      reportedBy: "Rohit Sharma",
      reportedDate: "2025-09-07",
      aiScore: 79,
      comments: 17,
      taskForceMembers: 22,
      coordinates: [26.9124, 75.7873]
    },
    {
      id: 10,
      title: "Water supply shortage in Gomti Nagar",
      category: "Water Supply",
      description: "Irregular water supply in Gomti Nagar extension affecting hundreds of families, water available only 2 hours daily.",
      priority: "High",
      status: "Reported",
      location: "Gomti Nagar, Lucknow, Uttar Pradesh",
      city: "Lucknow",
      state: "Uttar Pradesh",
      reportedBy: "Sunita Singh",
      reportedDate: "2025-09-11",
      aiScore: 85,
      comments: 31,
      taskForceMembers: 27,
      coordinates: [26.8467, 80.9462]
    }
  ],
  users: [
    {
      id: 1,
      name: "Priya Sharma",
      role: "citizen",
      city: "Gurgaon",
      state: "Haryana",
      issuesReported: 4,
      issuesResolved: 2,
      badges: ["First Reporter", "Community Helper", "Delhi NCR Champion"],
      points: 320
    },
    {
      id: 2, 
      name: "Rajesh Kumar",
      role: "citizen",
      city: "New Delhi",
      state: "Delhi",
      issuesReported: 7,
      issuesResolved: 5,
      badges: ["Problem Solver", "Top Contributor", "Air Quality Advocate"],
      points: 580
    },
    {
      id: 3,
      name: "Municipal Officer",
      role: "admin",
      city: "Mumbai",
      state: "Maharashtra", 
      issuesReported: 0,
      issuesResolved: 23,
      badges: ["Issue Resolver", "Community Manager", "Maharashtra Official"],
      points: 850
    }
  ],
  categories: [
    "Air Pollution",
    "Road Infrastructure", 
    "Public Safety",
    "Waste Management",
    "Traffic Management",
    "Sanitation",
    "Urban Planning",
    "Power Supply",
    "Water Supply",
    "Monsoon Drainage",
    "Public Transport",
    "Other"
  ],
  priorities: ["Low", "Medium", "High", "Critical"],
  statuses: ["Reported", "Under Review", "In Progress", "Resolved", "Closed"],
  states: [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi"
  ],
  majorCities: [
    "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Ahmedabad", "Chennai", "Kolkata", "Surat", "Pune", "Jaipur", "Lucknow", "Kanpur", "Nagpur", "Indore", "Thane", "Bhopal", "Visakhapatnam", "Pimpri-Chinchwad", "Patna", "Vadodara", "Ghaziabad", "Ludhiana", "Agra", "Nashik", "Faridabad", "Meerut", "Rajkot", "Kalyan-Dombivali", "Vasai-Virar", "Varanasi", "Srinagar", "Aurangabad", "Dhanbad", "Amritsar", "Navi Mumbai", "Allahabad", "Ranchi", "Howrah", "Coimbatore", "Jabalpur", "Gwalior", "Vijayawada", "Jodhpur", "Madurai", "Raipur", "Kota", "Gurgaon", "Chandigarh", "Solapur"
  ],
  cityStateMapping: {
    "Mumbai": "Maharashtra", "Delhi": "Delhi", "Bangalore": "Karnataka", "Hyderabad": "Telangana", "Ahmedabad": "Gujarat", 
    "Chennai": "Tamil Nadu", "Kolkata": "West Bengal", "Surat": "Gujarat", "Pune": "Maharashtra", "Jaipur": "Rajasthan",
    "Lucknow": "Uttar Pradesh", "Kanpur": "Uttar Pradesh", "Nagpur": "Maharashtra", "Indore": "Madhya Pradesh", 
    "Gurgaon": "Haryana", "New Delhi": "Delhi", "Lonavala": "Maharashtra"
  },
  badges: [
    {
      name: "First Reporter",
      description: "Reported your first issue in India",
      icon: "🏆"
    },
    {
      name: "Problem Solver", 
      description: "Helped resolve 3+ community issues",
      icon: "⚡"
    },
    {
      name: "Community Helper",
      description: "Joined 5+ task forces across India", 
      icon: "🤝"
    },
    {
      name: "Top Contributor",
      description: "Top 10% of civic contributors in India",
      icon: "⭐"
    },
    {
      name: "Delhi NCR Champion",
      description: "Active reporter in Delhi NCR region",
      icon: "🏛️"
    },
    {
      name: "Air Quality Advocate",
      description: "Champion for clean air initiatives",
      icon: "🌬️"
    },
    {
      name: "Maharashtra Official",
      description: "Government representative for Maharashtra",
      icon: "🏢"
    }
  ]
};

// Application State
let currentUser = appData.users[0];
let currentView = 'home';
let filteredIssues = [...appData.sampleIssues];
let currentSort = 'latest';
let searchTerm = '';

// Utility Functions
function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function calculateAIScore(category, priority) {
  const baseScores = {
    'Air Pollution': 85,
    'Road Infrastructure': 70,
    'Public Safety': 90,
    'Waste Management': 65,
    'Traffic Management': 75,
    'Sanitation': 80,
    'Urban Planning': 60,
    'Power Supply': 70,
    'Water Supply': 85,
    'Monsoon Drainage': 80,
    'Public Transport': 65,
    'Other': 50
  };
  
  const priorityMultipliers = {
    'Low': 0.8,
    'Medium': 1.0,
    'High': 1.2,
    'Critical': 1.4
  };
  
  return Math.round((baseScores[category] || 50) * (priorityMultipliers[priority] || 1.0));
}

function showToast(message) {
  const toast = document.getElementById('successToast');
  const messageEl = document.getElementById('toastMessage');
  if (toast && messageEl) {
    messageEl.textContent = message;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
      toast.classList.add('hidden');
    }, 4000);
  }
}

function getStateCounts() {
  const stateCounts = {};
  appData.states.forEach(state => {
    stateCounts[state] = appData.sampleIssues.filter(issue => issue.state === state).length;
  });
  return stateCounts;
}

function getCategoryCounts() {
  const categoryCounts = {};
  appData.categories.forEach(category => {
    categoryCounts[category] = appData.sampleIssues.filter(issue => issue.category === category).length;
  });
  return categoryCounts;
}

// View Management
function switchView(viewName) {
  console.log('Switching to view:', viewName);
  
  try {
    // Map view names to actual view IDs
    const viewMapping = {
      'home': 'homeView',
      'map': 'mapView',
      'public-issues': 'publicIssuesView',
      'dashboard': 'dashboardView',
      'admin': 'adminView'
    };
    
    const actualViewId = viewMapping[viewName] || viewName + 'View';
    
    // Update navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.view === viewName) {
        btn.classList.add('active');
      }
    });
    
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
      view.classList.remove('active');
    });
    
    // Show target view
    const targetView = document.getElementById(actualViewId);
    if (targetView) {
      targetView.classList.add('active');
      currentView = viewName;
      
      // Load view-specific content
      switch (viewName) {
        case 'home':
          loadHomeView();
          break;
        case 'map':
          loadMapView();
          break;
        case 'public-issues':
          loadPublicIssuesView();
          break;
        case 'dashboard':
          loadDashboardView();
          break;
        case 'admin':
          loadAdminView();
          break;
      }
      
      console.log('Successfully switched to view:', viewName);
    } else {
      console.error('Target view not found:', actualViewId);
    }
  } catch (error) {
    console.error('Error switching view:', error);
  }
}

// Make functions globally available
 window.switchView = switchView;

// Home View Functions
function loadHomeView() {
  try {
    updateStatistics();
    loadTrendingIssues();
    setTimeout(() => loadStateChart(), 100);
  } catch (error) {
    console.error('Error loading home view:', error);
  }
}

function updateStatistics() {
  const totalIssues = appData.sampleIssues.length;
  const resolvedIssues = appData.sampleIssues.filter(issue => issue.status === 'Resolved').length;
  const activeUsers = appData.users.length;
  const statesActive = new Set(appData.sampleIssues.map(issue => issue.state)).size;
  
  const elements = [
    { id: 'totalIssues', value: totalIssues },
    { id: 'resolvedIssues', value: resolvedIssues },
    { id: 'activeUsers', value: `${activeUsers}K` },
    { id: 'statesActive', value: statesActive }
  ];
  
  elements.forEach(({ id, value }) => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = value;
    }
  });
}

function loadTrendingIssues() {
  const trendingIssues = appData.sampleIssues
    .sort((a, b) => b.aiScore - a.aiScore)
    .slice(0, 6);
    
  const container = document.getElementById('trendingIssuesGrid');
  
  if (container) {
    container.innerHTML = trendingIssues.map(issue => `
      <div class="issue-card" onclick="showIssueDetails(${issue.id})">
        <div class="issue-card__header">
          <h4 class="issue-card__title">${issue.title}</h4>
          <span class="issue-card__priority priority--${issue.priority.toLowerCase()}">${issue.priority}</span>
        </div>
        <div class="issue-card__meta">
          <span>📍 ${issue.city}, ${issue.state}</span>
          <span>📅 ${formatDate(issue.reportedDate)}</span>
          <span class="status status--${issue.status.toLowerCase().replace(' ', '-')}">${issue.status}</span>
        </div>
        <p class="issue-card__description">${issue.description}</p>
        <div class="issue-card__footer">
          <div class="issue-card__stats">
            <span>💬 ${issue.comments}</span>
            <span>👥 ${issue.taskForceMembers}</span>
          </div>
          <div class="ai-score">🤖 AI Score: ${issue.aiScore}</div>
        </div>
      </div>
    `).join('');
  }
}

function loadStateChart() {
  try {
    const stateCtx = document.getElementById('stateChart');
    if (stateCtx && typeof Chart !== 'undefined') {
      const stateCounts = getStateCounts();
      const topStates = Object.entries(stateCounts)
        .filter(([state, count]) => count > 0)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 8);
      
      new Chart(stateCtx, {
        type: 'bar',
        data: {
          labels: topStates.map(([state]) => state),
          datasets: [{
            label: 'Issues Reported',
            data: topStates.map(([, count]) => count),
            backgroundColor: '#1FB8CD',
            borderColor: '#138808',
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: { beginAtZero: true }
          }
        }
      });
    }
  } catch (error) {
    console.error('Error loading state chart:', error);
  }
}

// Map View Functions
function loadMapView() {
  try {
    populateMapFilters();
    if (!window._leafletLoaded) {
  initLeafletMap();
  window._leafletLoaded = true; // prevent double-loading
}

    renderMapMarkers();
  } catch (error) {
    console.error('Error loading map view:', error);
  }
}

function populateMapFilters() {
  const filters = [
    { id: 'stateFilter', options: appData.states, placeholder: 'All States/UTs' },
    { id: 'categoryFilter', options: appData.categories, placeholder: 'All Categories' },
    { id: 'statusFilter', options: appData.statuses, placeholder: 'All Statuses' },
    { id: 'priorityFilter', options: appData.priorities, placeholder: 'All Priorities' }
  ];
  
  filters.forEach(({ id, options, placeholder }) => {
    const element = document.getElementById(id);
    if (element) {
      element.innerHTML = `<option value="">${placeholder}</option>` + 
        options.map(option => `<option value="${option}">${option}</option>`).join('');
    }
  });
}

function renderMapMarkers() {
  const container = document.getElementById('mapMarkers');
  
  if (container) {
    container.innerHTML = filteredIssues.map(issue => {
      // Distribute markers across different regions of India
      let x, y;
      
      switch (issue.state) {
        case 'Delhi':
        case 'Haryana':
        case 'Punjab':
          x = Math.random() * 15 + 40; y = Math.random() * 15 + 25;
          break;
        case 'Maharashtra':
        case 'Gujarat':
          x = Math.random() * 15 + 25; y = Math.random() * 15 + 45;
          break;
        case 'Karnataka':
        case 'Tamil Nadu':
        case 'Telangana':
          x = Math.random() * 15 + 45; y = Math.random() * 15 + 65;
          break;
        case 'West Bengal':
        case 'Uttar Pradesh':
          x = Math.random() * 15 + 60; y = Math.random() * 15 + 35;
          break;
        case 'Rajasthan':
          x = Math.random() * 15 + 30; y = Math.random() * 15 + 30;
          break;
        default:
          x = Math.random() * 60 + 20; y = Math.random() * 50 + 25;
      }
      
      return `
        <div class="map-marker marker--${issue.priority.toLowerCase()}" 
             style="left: ${x}%; top: ${y}%;"
             onclick="showIssueDetails(${issue.id})"
             title="${issue.title} - ${issue.city}, ${issue.state}">
        </div>
      `;
    }).join('');
  }
}

function filterMapIssues() {
  try {
    const stateValue = document.getElementById('stateFilter')?.value || '';
    const categoryValue = document.getElementById('categoryFilter')?.value || '';
    const statusValue = document.getElementById('statusFilter')?.value || '';
    const priorityValue = document.getElementById('priorityFilter')?.value || '';
    
    filteredIssues = appData.sampleIssues.filter(issue => {
      return (!stateValue || issue.state === stateValue) &&
             (!categoryValue || issue.category === categoryValue) &&
             (!statusValue || issue.status === statusValue) &&
             (!priorityValue || issue.priority === priorityValue);
    });
    
    renderMapMarkers();
  } catch (error) {
    console.error('Error filtering map issues:', error);
  }
}

// Public Issues View Functions
function loadPublicIssuesView() {
  try {
    populatePublicIssuesFilters();
    applyFiltersAndSort();
    setupSortButtons();
  } catch (error) {
    console.error('Error loading public issues view:', error);
  }
}

function populatePublicIssuesFilters() {
  const filters = [
    { id: 'issuesStateFilter', options: appData.states, placeholder: 'Browse by State' },
    { id: 'issuesCategoryFilter', options: appData.categories, placeholder: 'All Categories' },
    { id: 'issuesPriorityFilter', options: appData.priorities, placeholder: 'All Priorities' }
  ];
  
  filters.forEach(({ id, options, placeholder }) => {
    const element = document.getElementById(id);
    if (element) {
      element.innerHTML = `<option value="">${placeholder}</option>` + 
        options.map(option => `<option value="${option}">${option}</option>`).join('');
    }
  });
}

function setupSortButtons() {
  document.querySelectorAll('.sort-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentSort = this.dataset.sort;
      applyFiltersAndSort();
    });
  });
}

function applyFiltersAndSort() {
  try {
    // Get filter values
    const stateValue = document.getElementById('issuesStateFilter')?.value || '';
    const categoryValue = document.getElementById('issuesCategoryFilter')?.value || '';
    const priorityValue = document.getElementById('issuesPriorityFilter')?.value || '';
    const searchValue = document.getElementById('issuesSearchInput')?.value.toLowerCase() || '';
    
    // Filter issues
    filteredIssues = appData.sampleIssues.filter(issue => {
      const matchesState = !stateValue || issue.state === stateValue;
      const matchesCategory = !categoryValue || issue.category === categoryValue;
      const matchesPriority = !priorityValue || issue.priority === priorityValue;
      const matchesSearch = !searchValue || 
        issue.title.toLowerCase().includes(searchValue) ||
        issue.description.toLowerCase().includes(searchValue) ||
        issue.location.toLowerCase().includes(searchValue) ||
        issue.category.toLowerCase().includes(searchValue);
      
      return matchesState && matchesCategory && matchesPriority && matchesSearch;
    });
    
    // Sort issues
    switch (currentSort) {
      case 'latest':
        filteredIssues.sort((a, b) => new Date(b.reportedDate) - new Date(a.reportedDate));
        break;
      case 'critical':
        const priorityOrder = { 'Critical': 4, 'High': 3, 'Medium': 2, 'Low': 1 };
        filteredIssues.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
        break;
      case 'supported':
        filteredIssues.sort((a, b) => b.taskForceMembers - a.taskForceMembers);
        break;
      case 'location':
        filteredIssues.sort((a, b) => a.state.localeCompare(b.state));
        break;
    }
    
    updateIssuesSummary();
    renderPublicIssues();
  } catch (error) {
    console.error('Error applying filters and sort:', error);
  }
}

function updateIssuesSummary() {
  const filteredCount = filteredIssues.length;
  const criticalCount = filteredIssues.filter(issue => issue.priority === 'Critical').length;
  const resolvedCount = filteredIssues.filter(issue => issue.status === 'Resolved').length;
  
  const elements = [
    { id: 'filteredCount', value: filteredCount },
    { id: 'criticalCount', value: criticalCount },
    { id: 'resolvedCount', value: resolvedCount }
  ];
  
  elements.forEach(({ id, value }) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  });
}

function renderPublicIssues() {
  const container = document.getElementById('publicIssuesGrid');
  
  if (container) {
    if (filteredIssues.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: var(--space-32); color: var(--color-text-secondary);">
          <h3>No issues found</h3>
          <p>Try adjusting your filters or search terms.</p>
        </div>
      `;
    } else {
      container.innerHTML = filteredIssues.map(issue => `
        <div class="issue-card" onclick="showIssueDetails(${issue.id})">
          <div class="issue-card__header">
            <h4 class="issue-card__title">${issue.title}</h4>
            <span class="issue-card__priority priority--${issue.priority.toLowerCase()}">${issue.priority}</span>
          </div>
          <div class="issue-card__meta">
            <span>🏛️ ${issue.city}, ${issue.state}</span>
            <span>📅 ${formatDate(issue.reportedDate)}</span>
            <span class="status status--${issue.status.toLowerCase().replace(' ', '-')}">${issue.status}</span>
          </div>
          <p class="issue-card__description">${issue.description}</p>
          <div class="issue-card__footer">
            <div class="issue-card__stats">
              <span>💬 ${issue.comments}</span>
              <span>👥 ${issue.taskForceMembers} joined</span>
            </div>
            <div class="ai-score">🤖 AI Impact: ${issue.aiScore}</div>
          </div>
        </div>
      `).join('');
    }
  }
}

// Dashboard View Functions
function loadDashboardView() {
  try {
    updateUserStats();
    loadUserBadges();
    loadLeaderboard();
    loadActivityFeed();
    loadNearbyIssues();
  } catch (error) {
    console.error('Error loading dashboard view:', error);
  }
}

function updateUserStats() {
  const stats = [
    { id: 'userIssuesReported', value: currentUser.issuesReported },
    { id: 'userIssuesResolved', value: currentUser.issuesResolved },
    { id: 'userPoints', value: currentUser.points }
  ];
  
  stats.forEach(({ id, value }) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  });
}

function loadUserBadges() {
  const container = document.getElementById('userBadges');
  if (!container) return;
  
  const userBadgeNames = currentUser.badges;
  
  container.innerHTML = userBadgeNames.map(badgeName => {
    const badge = appData.badges.find(b => b.name === badgeName);
    return badge ? `
      <div class="badge-item">
        <div class="badge-icon">${badge.icon}</div>
        <div class="badge-name">${badge.name}</div>
      </div>
    ` : '';
  }).join('');
}

function loadLeaderboard() {
  const container = document.getElementById('leaderboard');
  if (!container) return;
  
  const sortedUsers = [...appData.users].sort((a, b) => b.points - a.points);
  
  container.innerHTML = sortedUsers.map((user, index) => `
    <div class="leaderboard-item">
      <span class="leaderboard-rank">#${index + 1}</span>
      <span class="leaderboard-name">${user.name} (${user.city})</span>
      <span class="leaderboard-points">${user.points} pts</span>
    </div>
  `).join('');
}

function loadActivityFeed() {
  const container = document.getElementById('activityFeed');
  if (!container) return;
  
  const activities = [
    { icon: '📝', text: 'You reported issue in Gurgaon, Haryana' },
    { icon: '🏆', text: 'You earned "Delhi NCR Champion" badge!' },
    { icon: '💬', text: 'New comment on your monsoon drainage report' },
    { icon: '✅', text: 'Street light issue in Koramangala resolved' }
  ];
  
  container.innerHTML = activities.map(activity => `
    <div class="activity-item">
      <div class="activity-icon">${activity.icon}</div>
      <div class="activity-text">${activity.text}</div>
    </div>
  `).join('');
}

function loadNearbyIssues() {
  const container = document.getElementById('nearbyIssuesList');
  if (!container) return;
  
  // Filter issues from same state as current user
  const nearbyIssues = appData.sampleIssues
    .filter(issue => issue.state === currentUser.state && issue.status !== 'Resolved')
    .slice(0, 4);
  
  container.innerHTML = nearbyIssues.map(issue => `
    <div class="issue-card" onclick="showIssueDetails(${issue.id})" style="padding: var(--space-12); cursor: pointer;">
      <h5 style="margin: 0 0 var(--space-8) 0;">${issue.title}</h5>
      <div class="issue-card__meta" style="margin-bottom: var(--space-8);">
        <span>📍 ${issue.city}</span>
        <span class="priority--${issue.priority.toLowerCase()}">${issue.priority}</span>
      </div>
      <p style="font-size: var(--font-size-sm); margin: 0; color: var(--color-text-secondary);">${issue.description.substring(0, 100)}...</p>
    </div>
  `).join('');
}

// Admin View Functions
function loadAdminView() {
  try {
    populateAdminFilters();
    setTimeout(() => loadAdminAnalytics(), 100);
    loadAdminIssuesTable();
  } catch (error) {
    console.error('Error loading admin view:', error);
  }
}

function populateAdminFilters() {
  const filters = [
    { id: 'adminStateFilter', options: appData.states, placeholder: 'All States/UTs' },
    { id: 'adminCategoryFilter', options: appData.categories, placeholder: 'All Categories' },
    { id: 'adminStatusFilter', options: appData.statuses, placeholder: 'All Statuses' }
  ];
  
  filters.forEach(({ id, options, placeholder }) => {
    const element = document.getElementById(id);
    if (element) {
      element.innerHTML = `<option value="">${placeholder}</option>` + 
        options.map(option => `<option value="${option}">${option}</option>`).join('');
    }
  });
}

function loadAdminAnalytics() {
  try {
    // Category Chart
    const categoryCtx = document.getElementById('categoryChart');
    if (categoryCtx && typeof Chart !== 'undefined') {
      const categoryCounts = appData.categories.map(category => 
        appData.sampleIssues.filter(issue => issue.category === category).length
      );
      
      new Chart(categoryCtx, {
        type: 'doughnut',
        data: {
          labels: appData.categories,
          datasets: [{
            data: categoryCounts,
            backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B', '#FF9933', '#138808']
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { position: 'bottom' }
          }
        }
      });
    }
    
    // Timeline Chart
    const timelineCtx = document.getElementById('timelineChart');
    if (timelineCtx && typeof Chart !== 'undefined') {
      new Chart(timelineCtx, {
        type: 'line',
        data: {
          labels: ['Aug 1', 'Aug 15', 'Sep 1', 'Sep 15', 'Today'],
          datasets: [{
            label: 'Issues Reported',
            data: [5, 12, 18, 25, 30],
            borderColor: '#1FB8CD',
            backgroundColor: 'rgba(31, 184, 205, 0.1)',
            tension: 0.4
          }, {
            label: 'Issues Resolved',
            data: [2, 6, 10, 15, 20],
            borderColor: '#138808',
            backgroundColor: 'rgba(19, 136, 8, 0.1)',
            tension: 0.4
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { position: 'bottom' } },
          scales: { y: { beginAtZero: true } }
        }
      });
    }
    
    // States Performance Chart
    const statesCtx = document.getElementById('statesChart');
    if (statesCtx && typeof Chart !== 'undefined') {
      const stateCounts = getStateCounts();
      const topStates = Object.entries(stateCounts)
        .filter(([state, count]) => count > 0)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5);
      
      new Chart(statesCtx, {
        type: 'bar',
        data: {
          labels: topStates.map(([state]) => state),
          datasets: [{
            label: 'Active Issues',
            data: topStates.map(([, count]) => count),
            backgroundColor: '#FF9933',
            borderColor: '#138808',
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true } }
        }
      });
    }
  } catch (error) {
    console.error('Error loading admin analytics:', error);
  }
}

function loadAdminIssuesTable() {
  const container = document.getElementById('adminIssuesTable');
  if (!container) return;
  
  const tableHTML = `
    <div class="table-header">
      <div>Title & Location</div>
      <div>Category</div>
      <div>Priority</div>
      <div>Status</div>
      <div>AI Score</div>
      <div>Actions</div>
    </div>
    ${appData.sampleIssues.map(issue => `
      <div class="table-row" onclick="showIssueDetails(${issue.id})">
        <div>
          <strong>${issue.title}</strong>
          <br><small>📍 ${issue.city}, ${issue.state}</small>
        </div>
        <div>${issue.category}</div>
        <div><span class="priority--${issue.priority.toLowerCase()}">${issue.priority}</span></div>
        <div><span class="status-badge status--${issue.status.toLowerCase().replace(' ', '-')}">${issue.status}</span></div>
        <div>${issue.aiScore}</div>
        <div>
          <select class="form-control" onchange="updateIssueStatus(${issue.id}, this.value)" onclick="event.stopPropagation()">
            <option value="">Update Status</option>
            ${appData.statuses.map(status => `<option value="${status}">${status}</option>`).join('')}
          </select>
        </div>
      </div>
    `).join('')}
  `;
  
  container.innerHTML = tableHTML;
}

function updateIssueStatus(issueId, newStatus) {
  if (newStatus) {
    const issue = appData.sampleIssues.find(i => i.id === issueId);
    if (issue) {
      issue.status = newStatus;
      showToast(`Issue status updated to: ${newStatus}`);
      loadAdminIssuesTable();
      updateStatistics();
      
      // Update current view if needed
      if (currentView === 'public-issues') {
        applyFiltersAndSort();
      }
    }
  }
}

// Issue Reporting Functions
function showIssueReportModal() {
  console.log('Opening issue report modal');
  try {
    const modal = document.getElementById('issueReportModal');
    if (modal) {
      populateReportFormDropdowns();
      modal.classList.remove('hidden');
    }
  } catch (error) {
    console.error('Error showing issue report modal:', error);
  }
}

function hideIssueReportModal() {
  try {
    const modal = document.getElementById('issueReportModal');
    if (modal) {
      modal.classList.add('hidden');
      const form = document.getElementById('issueReportForm');
      if (form) form.reset();
    }
  } catch (error) {
    console.error('Error hiding issue report modal:', error);
  }
}

function populateReportFormDropdowns() {
  const dropdowns = [
    { id: 'issueState', options: appData.states, placeholder: 'Select State/UT' },
    { id: 'issueCategory', options: appData.categories, placeholder: 'Select Category' },
    { id: 'issuePriority', options: appData.priorities, placeholder: 'Select Priority' }
  ];
  
  dropdowns.forEach(({ id, options, placeholder }) => {
    const element = document.getElementById(id);
    if (element) {
      element.innerHTML = `<option value="">${placeholder}</option>` + 
        options.map(option => `<option value="${option}">${option}</option>`).join('');
    }
  });
  
  // Setup state-city dependency
  const stateSelect = document.getElementById('issueState');
  const citySelect = document.getElementById('issueCity');
  
  if (stateSelect && citySelect) {
    stateSelect.addEventListener('change', function() {
      const selectedState = this.value;
      const citiesInState = appData.majorCities.filter(city => 
        appData.cityStateMapping[city] === selectedState
      );
      
      if (citiesInState.length > 0) {
        citySelect.innerHTML = `<option value="">Select City</option>` + 
          citiesInState.map(city => `<option value="${city}">${city}</option>`).join('');
      } else {
        citySelect.innerHTML = '<option value="">Enter city manually below</option>';
      }
    });
  }
}

function submitIssueReport(event) {
  event.preventDefault();
  console.log('Submitting issue report');
  
  try {
    const title = document.getElementById('issueTitle').value;
    const state = document.getElementById('issueState').value;
    const city = document.getElementById('issueCity').value || document.getElementById('issueLocation').value.split(',')[0];
    const category = document.getElementById('issueCategory').value;
    const description = document.getElementById('issueDescription').value;
    const priority = document.getElementById('issuePriority').value;
    const location = document.getElementById('issueLocation').value;
    const anonymous = document.getElementById('anonymousReport').checked;
    
    const newIssue = {
      id: appData.sampleIssues.length + 1,
      title,
      category,
      description,
      priority,
      status: 'Reported',
      location: `${location}, ${city}, ${state}`,
      city,
      state,
      reportedBy: anonymous ? 'Anonymous' : currentUser.name,
      reportedDate: new Date().toISOString().split('T')[0],
      aiScore: calculateAIScore(category, priority),
      comments: 0,
      taskForceMembers: 0,
      coordinates: [Math.random() * 10 + 20, Math.random() * 10 + 70]
    };
    
    appData.sampleIssues.unshift(newIssue);
    currentUser.issuesReported++;
    
    hideIssueReportModal();
    showToast(`Issue reported successfully in ${city}, ${state}! AI Impact Score: ${newIssue.aiScore}`);
    
    // Refresh current view
    if (currentView === 'home') {
      loadHomeView();
    } else if (currentView === 'map') {
      filteredIssues = [...appData.sampleIssues];
      renderMapMarkers();
    } else if (currentView === 'public-issues') {
      applyFiltersAndSort();
    }
  } catch (error) {
    console.error('Error submitting issue report:', error);
  }
}

// Issue Details Functions
function showIssueDetails(issueId) {
  console.log('Showing issue details for ID:', issueId);
  try {
    const issue = appData.sampleIssues.find(i => i.id === issueId);
    if (!issue) return;
    
    const modal = document.getElementById('issueDetailsModal');
    const title = document.getElementById('issueDetailsTitle');
    const content = document.getElementById('issueDetailsContent');
    
    if (!modal || !title || !content) return;
    
    title.textContent = issue.title;
    
    const statusProgress = {
      'Reported': 25,
      'Under Review': 50,
      'In Progress': 75,
      'Resolved': 100
    };
    
    content.innerHTML = `
      <div class="issue-details">
        <div class="issue-meta">
          <div class="issue-meta-item">
            <strong>Category:</strong> ${issue.category}
          </div>
          <div class="issue-meta-item">
            <strong>Priority:</strong> <span class="priority--${issue.priority.toLowerCase()}">${issue.priority}</span>
          </div>
          <div class="issue-meta-item">
            <strong>Location:</strong> 🏛️ ${issue.location}
          </div>
          <div class="issue-meta-item">
            <strong>State:</strong> ${issue.state}
          </div>
          <div class="issue-meta-item">
            <strong>Reported by:</strong> ${issue.reportedBy}
          </div>
          <div class="issue-meta-item">
            <strong>Reported on:</strong> ${formatDate(issue.reportedDate)}
          </div>
          <div class="issue-meta-item">
            <strong>AI Impact Score:</strong> <span class="ai-score">🤖 ${issue.aiScore}</span>
          </div>
          <div class="issue-meta-item">
            <strong>Current Status:</strong> <span class="status--${issue.status.toLowerCase().replace(' ', '-')}">${issue.status}</span>
          </div>
        </div>
        
        <div class="issue-description">
          <h4>Issue Description</h4>
          <p>${issue.description}</p>
        </div>
        
        <div class="progress-tracker">
          <h4>Resolution Progress</h4>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${statusProgress[issue.status] || 0}%"></div>
          </div>
          <div class="progress-status">${issue.status}</div>
        </div>
        
        <div class="issue-engagement">
          <div class="engagement-stats">
            <div class="stat">
              <div class="stat-number">💬 ${issue.comments}</div>
              <div class="stat-label">Comments</div>
            </div>
            <div class="stat">
              <div class="stat-number">👥 ${issue.taskForceMembers}</div>
              <div class="stat-label">Citizens Joined</div>
            </div>
            <div class="stat">
              <div class="stat-number">🤖 ${issue.aiScore}</div>
              <div class="stat-label">AI Impact Score</div>
            </div>
          </div>
          
          <div class="engagement-actions">
            <button class="btn btn--primary" onclick="joinTaskForce(${issue.id})">Join Community Action</button>
            <button class="btn btn--secondary" onclick="addComment(${issue.id})">Add Comment</button>
            <button class="btn btn--outline" onclick="shareIssue(${issue.id})">Share Issue</button>
          </div>
        </div>
        
        <div class="comments-section">
          <h4>Community Comments</h4>
          <div class="comment">
            <div class="comment-author">Rajesh Kumar (Delhi)</div>
            <div class="comment-text">I've contacted the local municipal corporation about this. They've acknowledged the issue and promised action within a week.</div>
            <div class="comment-time">2 days ago</div>
          </div>
          <div class="comment">
            <div class="comment-author">Deepa Nair (Bangalore)</div>
            <div class="comment-text">Similar issue reported in our area. We should coordinate with local civic bodies for faster resolution.</div>
            <div class="comment-time">3 days ago</div>
          </div>
          <div class="comment">
            <div class="comment-author">Municipal Officer (${issue.state})</div>
            <div class="comment-text">Issue has been forwarded to the concerned department. Expected resolution timeline: 7-10 days.</div>
            <div class="comment-time">5 days ago</div>
          </div>
        </div>
      </div>
    `;
    
    modal.classList.remove('hidden');
  } catch (error) {
    console.error('Error showing issue details:', error);
  }
}

function hideIssueDetailsModal() {
  try {
    const modal = document.getElementById('issueDetailsModal');
    if (modal) {
      modal.classList.add('hidden');
    }
  } catch (error) {
    console.error('Error hiding issue details modal:', error);
  }
}

function joinTaskForce(issueId) {
  try {
    const issue = appData.sampleIssues.find(i => i.id === issueId);
    if (issue) {
      issue.taskForceMembers++;
      showToast('Successfully joined the community action team!');
      hideIssueDetailsModal();
      
      // Refresh current view
      if (currentView === 'public-issues') {
        applyFiltersAndSort();
      }
    }
  } catch (error) {
    console.error('Error joining task force:', error);
  }
}

function addComment(issueId) {
  try {
    const issue = appData.sampleIssues.find(i => i.id === issueId);
    if (issue) {
      issue.comments++;
      showToast('Comment added successfully!');
      hideIssueDetailsModal();
    }
  } catch (error) {
    console.error('Error adding comment:', error);
  }
}

function shareIssue(issueId) {
  const issue = appData.sampleIssues.find(i => i.id === issueId);
  if (issue && navigator.share) {
    navigator.share({
      title: issue.title,
      text: `Check out this civic issue in ${issue.city}, ${issue.state}`,
      url: window.location.href
    });
  } else {
    showToast('Issue details copied to clipboard!');
  }
}

// Make functions globally available
window.showIssueDetails = showIssueDetails;
window.joinTaskForce = joinTaskForce;
window.addComment = addComment;
window.shareIssue = shareIssue;
window.updateIssueStatus = updateIssueStatus;
window.filterMapIssues = filterMapIssues;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM Content Loaded - Initializing Civic Pulse India');
  
  try {
    // Setup event listeners
    console.log('Setting up event listeners...');
    
    // Navigation buttons
    document.querySelectorAll('.nav-btn').forEach((btn, index) => {
      console.log(`Setting up nav button ${index}:`, btn.dataset.view);
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        const viewName = this.dataset.view;
        console.log('Nav button clicked:', viewName);
        if (viewName) {
          switchView(viewName);
        }
      });
    });
    
    // Report Issue buttons
    const reportBtns = ['reportIssueBtn', 'heroReportBtn'];
    reportBtns.forEach(btnId => {
      const btn = document.getElementById(btnId);
      if (btn) {
        console.log(`Setting up ${btnId} button`);
        btn.addEventListener('click', function(e) {
          e.preventDefault();
          console.log(`${btnId} clicked`);
          showIssueReportModal();
        });
      }
    });
    
    // Hero action buttons
    const heroMapBtn = document.getElementById('heroMapBtn');
    if (heroMapBtn) {
      heroMapBtn.addEventListener('click', function(e) {
        e.preventDefault();
        switchView('map');
      });
    }
    
    const heroExploreBtn = document.getElementById('heroExploreBtn');
    if (heroExploreBtn) {
      heroExploreBtn.addEventListener('click', function(e) {
        e.preventDefault();
        switchView('public-issues');
      });
    }
    
    const viewAllIssuesBtn = document.getElementById('viewAllIssuesBtn');
    if (viewAllIssuesBtn) {
      viewAllIssuesBtn.addEventListener('click', function(e) {
        e.preventDefault();
        switchView('public-issues');
      });
    }
    
    // Modal controls
    const modalControls = [
      { id: 'closeReportModal', action: hideIssueReportModal },
      { id: 'cancelReport', action: hideIssueReportModal },
      { id: 'closeDetailsModal', action: hideIssueDetailsModal }
    ];
    
    modalControls.forEach(({ id, action }) => {
      const element = document.getElementById(id);
      if (element) {
        element.addEventListener('click', action);
      }
    });
    
    // Form submission
    const issueForm = document.getElementById('issueReportForm');
    if (issueForm) {
      issueForm.addEventListener('submit', submitIssueReport);
    }
    
    // Map filters
    const mapFilters = ['stateFilter', 'categoryFilter', 'statusFilter', 'priorityFilter'];
    mapFilters.forEach(filterId => {
      const filter = document.getElementById(filterId);
      if (filter) {
        filter.addEventListener('change', filterMapIssues);
      }
    });
    
    // Public issues filters
    const publicFilters = ['issuesStateFilter', 'issuesCategoryFilter', 'issuesPriorityFilter'];
    publicFilters.forEach(filterId => {
      const filter = document.getElementById(filterId);
      if (filter) {
        filter.addEventListener('change', applyFiltersAndSort);
      }
    });
    
    // Search input
    const searchInput = document.getElementById('issuesSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', applyFiltersAndSort);
    }
    
    // Toggle heatmap
    const toggleHeatmapBtn = document.getElementById('toggleHeatmap');
    if (toggleHeatmapBtn) {
      toggleHeatmapBtn.addEventListener('click', function() {
        const mapContainer = document.getElementById('indiaMapContainer');
        if (mapContainer) {
          mapContainer.style.background = mapContainer.style.background.includes('linear-gradient') ? 
            'linear-gradient(135deg, var(--color-india-bg-1), var(--color-bg-8), var(--color-india-bg-2))' : 
            'linear-gradient(45deg, rgba(255,153,51,0.2) 0%, rgba(31,184,205,0.2) 50%, rgba(19,136,8,0.2) 100%)';
          showToast('India density view toggled!');
        }
      });
    }
    
    // File upload simulation
    const uploadPlaceholder = document.querySelector('.file-upload-placeholder');
    const issuePhoto = document.getElementById('issuePhoto');
    
    if (uploadPlaceholder && issuePhoto) {
      uploadPlaceholder.addEventListener('click', () => issuePhoto.click());
      
      issuePhoto.addEventListener('change', function() {
        if (this.files[0]) {
          const uploadText = document.querySelector('.upload-text');
          if (uploadText) {
            uploadText.textContent = `Selected: ${this.files[0].name}`;
          }
        }
      });
    }
    
    // Modal backdrop clicks
    document.querySelectorAll('.modal__backdrop').forEach(backdrop => {
      backdrop.addEventListener('click', function() {
        this.closest('.modal').classList.add('hidden');
      });
    });
    
    console.log('Event listeners setup complete');
    
    // Initialize with home view
    switchView('home');
    
    console.log('Civic Pulse India initialized successfully');
    
  } catch (error) {
    console.error('Error during initialization:', error);
  }
  function initLeafletMap() {
  const map = L.map('liveMap').setView([22.9734, 78.6569], 5); // Center of India

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  // Plot every issue as a marker
  appData.sampleIssues.forEach(issue => {
    const [lat, lng] = issue.coordinates;
    L.marker([lat, lng])
      .addTo(map)
      .bindPopup(
        `<strong>${issue.title}</strong><br>
         ${issue.city}, ${issue.state}<br>
         Priority: ${issue.priority}`
      );
  });
}

// call when map view loads
window.initLeafletMap = initLeafletMap;

});