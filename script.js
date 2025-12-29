function rand(min, max){return Math.floor(Math.random()*(max-min+1))+min}

function makeData(days){
  const labels=[]; const values=[];
  for(let i=days-1;i>=0;i--){
    const d=new Date(); d.setDate(d.getDate()-i);
    labels.push(d.toLocaleDateString());
    values.push(rand(50,500));
  }
  return {labels, values};
}

function updateMetrics(data){
  const total = data.values.reduce((a,b)=>a+b,0);
  document.getElementById('usersVal').textContent = (rand(2000,8000)).toLocaleString();
  document.getElementById('sessionsVal').textContent = total.toLocaleString();
  document.getElementById('conversionVal').textContent = (Math.random()*5+0.5).toFixed(2) + '%';
  document.getElementById('revenueVal').textContent = '$' + (rand(2000,12000)).toLocaleString();
}

function populateTable(){
  const pages = [
    {page:'/home', views:rand(400,1200), bounce:rand(20,80)+'%'},
    {page:'/pricing', views:rand(200,800), bounce:rand(10,60)+'%'},
    {page:'/docs', views:rand(100,600), bounce:rand(10,50)+'%'},
    {page:'/contact', views:rand(50,300), bounce:rand(30,85)+'%'},
  ];
  const tbody = document.querySelector('#pagesTable tbody'); tbody.innerHTML='';
  pages.forEach(p=>{
    const tr=document.createElement('tr');
    tr.innerHTML = `<td>${p.page}</td><td>${p.views}</td><td>${p.bounce}</td>`;
    tbody.appendChild(tr);
  });
}

let chart;
function initChart(labels, values){
  const ctx = document.getElementById('trafficChart').getContext('2d');
  if(chart) chart.destroy();
  chart = new Chart(ctx, {
    type:'line',
    data:{labels, datasets:[{label:'Visitors',data:values,borderColor:getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),fill:true,backgroundColor:'rgba(37,99,235,0.08)',tension:0.2}]},
    options:{responsive:true,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}}
  });
}

function refresh(){
  const days = parseInt(document.getElementById('rangeSelect').value,10);
  const data = makeData(days);
  updateMetrics(data);
  initChart(data.labels, data.values);
  populateTable();
}

document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('refreshBtn').addEventListener('click',refresh);
  document.getElementById('rangeSelect').addEventListener('change',refresh);
  document.getElementById('toggleTheme').addEventListener('click',()=>document.body.classList.toggle('dark'));
  document.getElementById('toggleSidebar').addEventListener('click',()=>{
    const sb=document.getElementById('sidebar'); sb.style.display = (sb.style.display==='none') ? '' : 'none';
  });
  // initial load
  refresh();
});
