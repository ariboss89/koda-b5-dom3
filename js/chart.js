const ctx = document.getElementById("myChart");
const selectCtg = document.querySelector("select");
const lbl = document.getElementById("lblTitle");

console.log(selectCtg);

const data2020 = [
  { category: "4-9 Tahun", total: 1914 },
  { category: "10-14 Tahun", total: 853 },
  { category: "15-19 Tahun", total: 436 },
  { category: "20-24 Tahun", total: 4075 },
  { category: "25-29 Tahun", total: 4912 },
  { category: "30-34 Tahun", total: 1057 },
];

const data2021 = [
  { category: "4-9 Tahun", total: 3914 },
  { category: "10-14 Tahun", total: 3853 },
  { category: "15-19 Tahun", total: 4036 },
  { category: "20-24 Tahun", total: 4075 },
  { category: "25-29 Tahun", total: 4119 },
  { category: "30-34 Tahun", total: 3057 },
];

const data2022 = [
  { category: "4-9 Tahun", total: 1914 },
  { category: "10-14 Tahun", total: 853 },
  { category: "15-19 Tahun", total: 7036 },
  { category: "20-24 Tahun", total: 2075 },
  { category: "25-29 Tahun", total: 5119 },
  { category: "30-34 Tahun", total: 6057 },
];

const canvas = document.querySelector("#myChart");
let labels;
let data;
let type;

selectCtg.addEventListener("change", () => {
  let info =
    (lbl.innerHTML = `Penduduk Provinsi Jawa Barat Tahun ${selectCtg.value}`);
  const chartInstance = Chart.getChart(ctx);

  console.log(chartInstance);

  if (selectCtg.value === "2020") {
    labels = data2020.map((datum) => datum.category);
    data = data2020.map((datum) => datum.total);
    type = "line";
    if (chartInstance == undefined) {
      createChart(info, labels, data, type);
    } else {
      chartInstance.destroy();
      createChart(info, labels, data, type);
    }
  } else if (selectCtg.value === "2021") {
    labels = data2021.map((datum) => datum.category);
    data = data2021.map((datum) => datum.total);
    type = "polarArea";
    if (chartInstance == undefined) {
      createChart(info, labels, data, type);
    } else {
      chartInstance.destroy();
      createChart(info, labels, data, type);
    }
  } else {
    labels = data2022.map((datum) => datum.category);
    data = data2022.map((datum) => datum.total);
    type = "pie";
    if (chartInstance == undefined) {
      createChart(info, labels, data, type);
    } else {
      chartInstance.destroy();
      createChart(info, labels, data, type);
    }
  }
});

function createChart(info, labels, data, type) {
  new Chart(canvas, {
    type: type,
    data: {
      labels,
      datasets: [
        {
          label: info,
          data,
        },
      ],
    },
  });
}
