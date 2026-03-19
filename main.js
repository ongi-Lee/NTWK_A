const THEME = {
    bookPrimary: '#22c55e', // Green
    moviePrimary: '#ef4444', // Red
    seriesPrimary: '#f97316', // Orange
    personPrimary: '#8b5cf6', // Violet
    linkMention: '#06b6d4', // Cyan
    linkAdaptation: '#f43f5e', // Rose
    linkDirector: '#eab308' // Yellow
};

const domElem = document.getElementById('3d-graph');
const detailsCard = document.getElementById('node-details');
const typeBadge = document.getElementById('node-type');
const titleElem = document.getElementById('node-name');
const descElem = document.getElementById('node-desc');
const metaElem = document.getElementById('node-meta');

// Initialize 3D Force Graph
const Graph = ForceGraph3D()(domElem)
    .graphData(diagramData)
    // Node styling
    .nodeAutoColorBy('group')
    .nodeVal(node => {
        if (node.group === 'book') return 10;
        if (node.group === 'person') return 8;
        if (node.group === 'series') return 13;
        return 15; // movie
    }) // Adjust size visually
    .nodeRelSize(7)
    // Custom renderer for 3D Node
    .nodeThreeObject(node => {
        const group = new THREE.Group();
        
        // Sphere Geometry
        let color = THEME.moviePrimary;
        if (node.group === 'book') color = THEME.bookPrimary;
        if (node.group === 'series') color = THEME.seriesPrimary;
        if (node.group === 'person') color = THEME.personPrimary;
        
        let size = 7;
        if (node.group === 'person') size = 5;
        const geometry = new THREE.SphereGeometry(size, 32, 32);
        
        // Make material a bit glowing
        const material = new THREE.MeshPhongMaterial({
            color: color,
            emissive: color,
            emissiveIntensity: 0.4,
            transparent: true,
            opacity: 0.9
        });
        const sphere = new THREE.Mesh(geometry, material);
        group.add(sphere);

        // Text Sprite (Label showing the name)
        const sprite = new SpriteText(node.name);
        sprite.color = '#ffffff';
        sprite.textHeight = 5;
        sprite.position.y = -12; // Position text beneath the node
        sprite.renderOrder = 999;
        sprite.material.depthTest = false;
        group.add(sprite);

        return group;
    })
    // Link styling depending on relation type
    .linkWidth(link => link.type === 'mention' ? 1 : 2)
    .linkColor(link => {
        if (link.type === 'mention') return THEME.linkMention;
        if (link.type === 'adaptation') return THEME.linkAdaptation;
        return THEME.linkDirector;
    })
    // Interactions
    .onNodeHover(node => domElem.style.cursor = node ? 'pointer' : null)
    .onNodeClick(node => {
        // 1. Calculate a new valid position maintaining distance
        const distance = 100;
        const distRatio = 1 + distance / Math.hypot(node.x, node.y, node.z);

        const newPos = node.x || node.y || node.z
            ? { x: node.x * distRatio, y: node.y * distRatio, z: node.z * distRatio }
            : { x: 0, y: 0, z: distance }; // Fallback if node is exactly at origin

        // 2. Smoothly move camera
        Graph.cameraPosition(
            newPos, // End position
            node,   // LookAt target (the node itself)
            2000    // Transition duration in ms
        );

        // Update UI Panel
        showNodeDetails(node);
    })
    .onBackgroundClick(() => {
        // Hide UI panel on background click
        detailsCard.classList.add('hidden');
        if (clickHint) clickHint.classList.remove('hidden');
    });

// Scene lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
Graph.scene().add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 1, 1000);
pointLight.position.set(0, 0, 0);
Graph.scene().add(pointLight);

// Handle UI updates
const clickHint = document.getElementById('click-hint');

function showNodeDetails(node) {
    detailsCard.classList.remove('hidden');
    if (clickHint) clickHint.classList.add('hidden');

    // Update Badge
    let typeName = '영화';
    if (node.group === 'book') typeName = '도서';
    if (node.group === 'series') typeName = '시리즈';
    if (node.group === 'person') typeName = '인물';
    
    typeBadge.textContent = typeName;
    typeBadge.className = `badge ${node.group}`;

    // Update Text
    titleElem.textContent = node.name;
    descElem.textContent = node.desc || '정보가 없습니다.';

    // Update Meta Info (Year, Author/Director)
    metaElem.innerHTML = '';
    const items = [];
    
    if (node.year) {
        items.push(`<div><strong>출시 연도:</strong> ${node.year}년</div>`);
    }
    if (node.group === 'book' && node.author) {
        items.push(`<div><strong>지은이:</strong> ${node.author}</div>`);
    }
    if ((node.group === 'movie' || node.group === 'series') && node.director) {
        items.push(`<div><strong>감독/제작:</strong> ${node.director}</div>`);
    }

    metaElem.innerHTML = items.join('');

    // Update Connections List
    const connectionsContainer = document.getElementById('node-connections-container');
    const connectionsList = document.getElementById('node-connections');
    
    // Find all links connected to this node
    const relatedLinks = Graph.graphData().links.filter(l => 
        (l.source.id || l.source) === node.id || (l.target.id || l.target) === node.id
    );

    if (relatedLinks.length > 0) {
        connectionsContainer.classList.remove('hidden');
        
        const listHtml = relatedLinks.map(link => {
            const isSource = (link.source.id || link.source) === node.id;
            // The Graph library replaces string IDs with actual node objects after init
            const otherNode = isSource ? link.target : link.source;
            const otherNodeName = otherNode.name || '알 수 없는 노드';
            
            // Determine badge color based on connection type
            let colorVar = 'var(--text-muted)';
            if (link.type === 'mention') colorVar = 'var(--mention-link)';
            if (link.type === 'adaptation') colorVar = 'var(--adaptation-link)';
            if (link.type === 'director') colorVar = 'var(--director-link)';

            return `
                <li class="connection-item">
                    <span class="connection-relation" style="color: ${colorVar};">${link.label || link.type}</span>
                    <span class="connection-target">${otherNodeName}</span>
                </li>
            `;
        }).join('');
        
        connectionsList.innerHTML = listHtml;
    } else {
        connectionsContainer.classList.add('hidden');
        connectionsList.innerHTML = '';
    }
}

// Auto rotation removed to allow user to focus on specific nodes freely.
