console.log('D3 Version:', d3.version);
const width = 600;
const height = 400;
const r = 50; // radius
// const sq_width = 30;
// const sq_height = 30;
//#1: modifying square width and height
const sq_width = 40;
const sq_height = 40;

const svg = d3.select('#vis')
    .append('svg')
    .attr('width', width)
    .attr('height', height);

    svg.append('circle')
    .attr('cx', width*0.25)
    .attr('cy', height*0.5)
    .attr('r', r)
    // #3: add strokes to all shapes
    .attr('stroke', 'hotpink')
    // .style('fill', 'pink')
    // #2: modifying shape color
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

const svg1 = d3.select('#vis1')
    .append('svg')    
    .attr('width', width)
    .attr('height', height);

    const sq_height1 = sq_width*5;

    // center bar
    svg1.append('rect')
    .attr('x', width*0.5 - (sq_width*0.5))
    .attr('y', (height * 0.5) - 100)
    .attr('width', sq_width)
    .attr('height', sq_height1)
    .attr('stroke', 'hotpink')
    .style('fill', 'lightgreen')

    // left bar
    svg1.append('rect')
    .attr('x', width*0.4 - (sq_width*0.5))
    .attr('y', (height * 0.5) - 100 + (sq_height1 * .2))
    .attr('width', sq_width)
    .attr('height', sq_height1*(4/5))
    .attr('stroke', 'hotpink')
    .style('fill', 'violet')


    // right bar
    svg1.append('rect')
    .attr('x', width*0.6 - (sq_width*0.5))
    .attr('y', (height * 0.5) - 100 - (sq_height1 * .2))
    .attr('width', sq_width)
    .attr('height', sq_height1*(6/5))
    .attr('stroke', 'hotpink')
    .style('fill', 'lavender')

    // leftmost bar
    svg1.append('rect')
    .attr('x', width*0.3 - (sq_width*0.5))
    .attr('y', (height * 0.5) - 100 + (sq_height1 * .4))
    .attr('width', sq_width)
    .attr('height', sq_height1*(3/5))
    .attr('stroke', 'hotpink')
    .style('fill', 'indigo')

    // rightmost bar
    svg1.append('rect')
    .attr('x', width*0.7 - (sq_width*0.5))
    .attr('y', (height * 0.5) - 100 - (sq_height1 * .4))
    .attr('width', sq_width)
    .attr('height', sq_height1*(7/5))
    .attr('stroke', 'hotpink')
    .style('fill', 'skyblue')

