document.getElementById('loading').classList.add('show');

const svg = document.getElementById("drawingGrid");
const rows = 28, cols = 28;
const slotSize = 10, gap = 1, cellSize = slotSize - gap;
let isDrawing = false;
let pixels = Array(rows).fill().map(() => Array(cols).fill(0));
let rects = [];

for (let y = 0; y < rows; y++) {
  rects[y] = [];
  for (let x = 0; x < cols; x++) {
    let rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", x * slotSize + gap / 2);
    rect.setAttribute("y", y * slotSize + gap / 2);
    rect.setAttribute("width", cellSize);
    rect.setAttribute("height", cellSize);
    rect.setAttribute("fill", "white");
    rect.setAttribute("stroke", "#eee");
    rect.dataset.x = x;
    rect.dataset.y = y;

    rect.addEventListener("mousedown", () => {
      isDrawing = true;
      paintBrush(x, y);
    });

    rect.addEventListener("mouseover", () => {
      if (isDrawing) paintBrush(x, y);
    });

    svg.appendChild(rect);
    rects[y][x] = rect;
  }
}
document.addEventListener("mouseup", () => isDrawing = false);

function paintBrush(cx, cy) {
  const offsets = [
    {dx:0, dy:0, w:1},
    {dx:1, dy:0, w:0.5}, {dx:-1, dy:0, w:0.5}, {dx:0, dy:1, w:0.5}, {dx:0, dy:-1, w:0.5},
    {dx:1, dy:1, w:0.25}, {dx:1, dy:-1, w:0.25}, {dx:-1, dy:1, w:0.25}, {dx:-1, dy:-1, w:0.25},
    {dx:2, dy:0, w:0.1}, {dx:-2, dy:0, w:0.1}, {dx:0, dy:2, w:0.1}, {dx:0, dy:-2, w:0.1}
  ];
  offsets.forEach(({dx, dy, w}) => {
    setPixel(cx+dx, cy+dy, w);
  });
  predictFromSvgGrid();
}

function setPixel(x, y, val) {
  if (x < 0 || y < 0 || x >= cols || y >= rows) return;
  pixels[y][x] = Math.min(1, pixels[y][x] + val);
  let color = 255 - Math.floor(pixels[y][x] * 255);
  rects[y][x].setAttribute("fill", `rgb(${color},${color},${color})`);
}

document.getElementById("clearBtn").addEventListener("click", () => {
  pixels = Array(rows).fill().map(() => Array(cols).fill(0));
  rects.flat().forEach(r => r.setAttribute("fill", "white"));
  updateChart(zeros);
  updatePredictionInfo("AI model ready! Start drawing a digit.", "success");
});

var labels = ['0','1','2','3','4','5','6','7','8','9'];
var zeros = [0,0,0,0,0,0,0,0,0,0];
var margin = {top: 20, right: 20, bottom: 30, left: 20},
    width = 320 - margin.left - margin.right,
    height = 180 - margin.top - margin.bottom;

var svgChart = d3.select("#svg-chart")
    .attr("width", width + margin.left + margin.right)
    .attr("height", height + margin.top + margin.bottom)
    .append("g")
    .attr("transform", "translate(" + margin.left + "," + margin.top + ")");

var x = d3.scale.ordinal()
          .rangeRoundBands([0, width], .1)
          .domain(labels);

var y = d3.scale.linear()
          .range([height, 0])
          .domain([0,1]);

var xAxis = d3.svg.axis()
              .scale(x)
              .orient("bottom")
              .tickSize(0);

svgChart.selectAll(".bar")
   .data(zeros)
   .enter().append("rect")
   .attr("class", "bar")
   .attr("x", function(d, i) { return x(i); })
   .attr("width", x.rangeBand())
   .attr("y", function(d) { return y(d); })
   .attr("height", function(d) { return height - y(d); });

svgChart.append("g")
   .attr("class", "x axis")
   .attr("transform", "translate(0," + height + ")")
   .call(xAxis);

function updateChart(d) {
  svgChart.selectAll(".bar")
    .data(d)
    .transition()
    .duration(300)
    .attr("y", function(d) { return y(d); })
    .attr("height", function(d) { return height - y(d); });
}

function updatePredictionInfo(message, type = "info") {
  const infoDiv = document.getElementById('predictionInfo');
  const colors = {
    info: '#000',
    success: '#000',
    warning: '#666'
  };
  
  infoDiv.innerHTML = `
    <h4>${message}</h4>
    <p>${type === 'info' ? 'Keep drawing to see more accurate predictions' : ''}</p>
  `;
  infoDiv.style.borderLeftColor = colors[type];
}

let model;
(async () => {
  try {
    model = await tf.loadLayersModel('model/model.json');
    document.getElementById('loading').classList.remove('show');
    updateChart(zeros);
    updatePredictionInfo("AI model ready! Start drawing a digit.", "success");
  } catch (error) {
    console.error('Error loading model:', error);
    document.getElementById('loading').classList.remove('show');
    updatePredictionInfo("Error loading AI model. Please refresh the page.", "warning");
  }
})();

function predictFromSvgGrid() {
  if (!model) return;
  
  const flatPixels = pixels.flat();
  const inputTensor = tf.tensor(flatPixels, [1, 784]);
  const prediction = model.predict(inputTensor);
  prediction.data().then(arr => {
    updateChart(arr);
    
    const maxIndex = arr.indexOf(Math.max(...arr));
    const confidence = (arr[maxIndex] * 100).toFixed(1);
    
    if (confidence > 50) {
      updatePredictionInfo(`Predicted: ${maxIndex} (${confidence}% confidence)`, "success");
    } else {
      updatePredictionInfo("Keep drawing for better prediction", "info");
    }
  });
}
