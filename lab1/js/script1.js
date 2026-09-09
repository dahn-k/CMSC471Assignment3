console.log('D3 Version:', d3.version);
const width = 600;
const height = 400;
const r = 50; // radius
// const sq_width = 30;
// const sq_height = 30;
//modifying square width and height
const sq_width = 40;
const sq_height = 40;

const svg = d3.select('#vis')
    .append('svg')
    .attr('width', width)
    .attr('height', height);

    svg.append('circle')
    //center of the circle
    .attr('cx', width/2)
    .attr('cy', height/2)
    // radius of the circle
    .attr('r', r)
    // color of the circle
    .style('fill', 'steelblue')

    svg.append('circle')
    .attr('cx', width*0.25)
    .attr('cy', height*0.5)
    .attr('r', r)
    .attr('stroke', 'hotpink')
    // .style('fill', 'pink')
    .style('fill', 'lightpink')

    svg.append('circle')
    .attr('cx', width*0.5)
    .attr('cy', height*0.5)
    .attr('r', r)
    .attr('stroke', 'hotpink')
    .style('fill', 'lemonchiffon')

    svg.append('circle')
    .attr('cx', width*0.75)
    .attr('cy', height*0.5)
    .attr('r', r)
    .attr('stroke', 'hotpink')
    .style('fill', 'turquoise')

    svg.append('rect')
    .attr('x', width*0.5 - (sq_width*0.5))
    .attr('y', (height * 0.5) - 100)
    .attr('width', sq_width)
    .attr('height', sq_height)
    .attr('stroke', 'hotpink')
    .style('fill', 'green')


