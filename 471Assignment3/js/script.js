// margin code
const margin = {top: 60, right: 40, bottom: 80, left: 125};
const width = 800 - margin.left - margin.right;
const height = 600 - margin.top - margin.bottom;

// global variables that store the sleep data and scales
let allData = [];
let xScale, yScale;

// Sleep stages and their colors
// Darker blue represents deeper sleep; yellow represents being awake.
const stageOrder = ["Awake", "REM", "Stage 1", "Stage 2", "Stage 3"];

const stageColors = {
    "Awake": "#f2d77a",
    "Stage 1": "#9ba9d8",
    "Stage 2": "#5277b9",
    "Stage 3": "#172f68",
    "REM": "#63a9a6"
};

// Descriptions adapted from the NHLBI information provided
const stageDescriptions = {
    "Awake": "The awake stage is when you are in neither REM or non-REM sleep. Throughout the night, this stage may be skipped over.",
    "Stage 1": "Stage 1 is the transition between wakefulness and sleep. It is the lightest stage of non-REM sleep.",
    "Stage 2": "When you reach Stage 2, you are in a light, non-REM sleep. You cycle through Stage 2 multiple times a night, and each round usually lasts longer than the one before",
    "Stage 3": "Stage 3 is called deep sleep or slow-wave sleep, based on a particular pattern that appears in measurements of brain activity. You usually spend more time in this stage early in the night.",
    "REM": "During REM sleep, your eyes twitch and your brain is active. Brain activity is similar to waking hours, and dreaming usually happens during this stage. Your muscles normally become limp to help prevent you from acting out your dreams."
};

// Example points for ONE 90-minute cycle.
// The vertical position represents the sleep stage, not a measured quantity.
const sleepCycle = [
    {time: 0, stage: "Awake", level: 0, description: stageDescriptions["Awake"]},
    {time: 5, stage: "Stage 1", level: 2, description: stageDescriptions["Stage 1"]},
    {time: 15, stage: "Stage 2", level: 3, description: stageDescriptions["Stage 2"]},
    {time: 35, stage: "Stage 3", level: 4, description: stageDescriptions["Stage 3"]},
    {time: 55, stage: "Stage 3", level: 4, description: stageDescriptions["Stage 3"]},
    {time: 65, stage: "Stage 2", level: 3, description: stageDescriptions["Stage 2"]},
    {time: 78, stage: "REM", level: 1, description: stageDescriptions["REM"]},
    {time: 90, stage: "Awake", level: 0, description: stageDescriptions["Awake"]}
];

// Load the data after the page is loaded
function init() {
    // In this example, the data is stored directly in an array instead of a CSV.
    allData = sleepCycle;

    // Initial rendering steps
    updateAxes();
    updateVis();
    addLegend();

    // Show the first stage explanation when the page loads
    showStageInfo(allData[1]);
}

// Draw x and y axes
// Add ticks and labels, and make sure everything lines up
function updateAxes() {
    // Remove old axes and labels before redrawing
    svg.selectAll(".axis").remove();
    svg.selectAll(".axis-label").remove();

    // x scale: time in minutes, from 0 to 90
    xScale = d3.scaleLinear()
        .domain([0, 90])
        .range([0, width]);

    const xAxis = d3.axisBottom(xScale)
        .tickValues([0, 15, 30, 45, 60, 75, 90])
        // .tickFormat(d => (d / 60).toFixed(2).replace(/0+$/, "").replace(/\\.$/, "") + " h");

    svg.append("g")
        .attr("class", "axis x-axis")
        .attr("transform", `translate(0, ${height})`)
        .call(xAxis);

    // y scale: sleep stage
    // The higher the level, the deeper the sleep stage.
    yScale = d3.scaleLinear()
        .domain([0, 4])
        .range([height, 0]);

    const yLabels = {
        0: "Awake",
        1: "REM",
        2: "Stage 1",
        3: "Stage 2",
        4: "Stage 3"
    };

    const yAxis = d3.axisLeft(yScale)
        .tickValues([0, 1, 2, 3, 4])
        .tickFormat(d => yLabels[d]);

    svg.append("g")
        .attr("class", "axis y-axis")
        .call(yAxis);

    // Add axis labels
    svg.append("text")
        .attr("x", width / 2)
        .attr("y", height + margin.bottom - 20)
        .attr("text-anchor", "middle")
        .text("Time in one sleep cycle (minutes)")
        .attr("class", "axis-label");

    svg.append("text")
        .attr("transform", "rotate(-90)")
        .attr("x", -height / 2)
        .attr("y", -margin.left + 25)
        .attr("text-anchor", "middle")
        .text("Sleep stage")
        .attr("class", "axis-label");
}

// Draws or updates the sleep-cycle line and points
function updateVis() {
    // Remove the old line segments before drawing the updated visualization
    svg.selectAll(".sleep-line").remove();

    // Draw each line segment separately so each sleep stage has its own color
    for (let i = 0; i < allData.length - 1; i++) {
        const currentPoint = allData[i];
        const nextPoint = allData[i + 1];

        svg.append("line")
            .attr("class", "sleep-line")
            .attr("x1", xScale(currentPoint.time))
            .attr("y1", yScale(currentPoint.level))
            .attr("x2", xScale(nextPoint.time))
            .attr("y2", yScale(nextPoint.level))
            .style("stroke", stageColors[nextPoint.stage]);
    }

    // Bind data to points. The time value is unique for each point.
    svg.selectAll(".sleep-point")
        .data(allData, d => d.time)
        .join(
            // Enter: add a point for each sleep-stage observation
            function(enter) {
                return enter
                    .append("circle")
                    .attr("class", "sleep-point")
                    .attr("cx", d => xScale(d.time))
                    .attr("cy", d => yScale(d.level))
                    .attr("r", 8)
                    .style("fill", d => stageColors[d.stage])
                    .on("mouseover", function(event, d) {
                        // Show a tooltip when the user hovers over a point
                        d3.select("#tooltip")
                            .style("display", "block")
                            .html(`<strong>${d.stage}</strong><br/>
                                   Time: ${d.time} minutes<br/>
                                   Click for more information.`)
                            .style("left", (event.pageX + 15) + "px")
                            .style("top", (event.pageY - 20) + "px");

                        d3.select(this)
                            .style("stroke", "#222")
                            .style("stroke-width", "4px");
                    })
                    .on("mouseout", function() {
                        d3.select("#tooltip")
                            .style("display", "none");

                        d3.select(this)
                            .style("stroke", "white")
                            .style("stroke-width", "2px");
                    })
                    .on("click", function(event, d) {
                        showStageInfo(d);

                        // Highlight the selected point
                        svg.selectAll(".sleep-point")
                            .classed("selected", p => p.time === d.time);
                    });
            },
            // Update: reposition existing points
            function(update) {
                return update
                    .attr("cx", d => xScale(d.time))
                    .attr("cy", d => yScale(d.level))
                    .style("fill", d => stageColors[d.stage]);
            },
            // Exit: remove points that are no longer in the data
            function(exit) {
                exit.remove();
            }
        );
}

// Update the explanation below the graph when a point is clicked
function showStageInfo(d) {
    d3.select("#stageTitle").text(d.stage);
    d3.select("#stageDescription").text(d.description);
}

// Adds a legend so users can decode the line colors
function addLegend() {
    const legendItems = [
        "Awake",
        "Stage 1",
        "Stage 2",
        "Stage 3",
        "REM"
    ];

    const legendSize = 10;
    const legendSpacing = 125;

    // Draw a colored square for each sleep stage
    svg.selectAll(".legend-square")
        .data(legendItems)
        .enter()
        .append("rect")
        .attr("class", "legend-square")
        .attr("x", (d, i) => i * legendSpacing)
        .attr("y", -margin.top / 2)
        .attr("width", legendSize)
        .attr("height", legendSize)
        .style("fill", d => stageColors[d]);

    // Add the stage name next to each square
    svg.selectAll(".legend-label")
        .data(legendItems)
        .enter()
        .append("text")
        .attr("class", "legend-label")
        .attr("x", (d, i) => i * legendSpacing + 15)
        .attr("y", -margin.top / 2 + legendSize)
        .text(d => d)
        .attr("text-anchor", "start");
}

// on load, do init()
window.addEventListener("load", init);

// Create SVG using the same margin convention as the class example
const svg = d3.select("#vis")
    .append("svg")
    .attr("width", width + margin.left + margin.right)
    .attr("height", height + margin.top + margin.bottom)
    .append("g")
    .attr("transform", `translate(${margin.left}, ${margin.top})`);
