let count;
let htmlDownload;

$('#submitRosterCount').on("click", function () {
  event.preventDefault();
  const rosterCount = $("#rosterCount")[0].valueAsNumber;
  count = rosterCount;
  console.log(rosterCount);
  $("#rosterHolder").css("display", "block");
  $("#rosterCountHolder").css("display", "none");
  $("#pdfDemo").css("display", "none");
  $("#resetRoster").css("display", "block");
  $("#pdfDownload").css("display", "block");
  $("#docXDownload").css("display", "block");
  $("#studentRoster").empty();
  for (let i = 0; i < rosterCount; i++) {
    $("#studentRoster").append(`<input type='text' id='student${i}'></input><br />`);
  }
})

$('#resetRoster').on("click", function () {
  event.preventDefault();
  $("#rosterHolder").css("display", "none");
  $("#rosterCountHolder").css("display", "block");
  $("#pdfDemo").css("display", "none");
  $("#resetRoster").css("display", "none");
})

$('#submitRoster').on("click", function () {
  event.preventDefault();
  let students = new Array();
  const lineHolder = `<tr><td class="topLine"></td></tr><tr><td class="midLine"></td></tr><tr><td class="bottomLine"></td></tr>`
  $("#rosterHolder").css("display", "none");
  $("#rosterCountHolder").css("display", "none");
  $("#pdfDemo").css("display", "block");

  $("#pdfDownload").css("display", "none");
  $("#docXDownload").css("display", "none");
  $("#resetRoster").css("display", "none");

  for (let i = 0; i < count; i++) {
    students[i] = $(`#student${i}`)[0].value;
  }

  for (let x = 0; x < students.length; x++) {
    for (let y = 0; y < 6; y++) {
      $(`#nameHolder`).append(`${students[x]}<br />`);
      $(`#lineFormatter`).append(lineHolder);
    }
  }
  htmlDownload = $(`#htmlDocument`);
  $("#resetRoster").css("display", "block");
  $("#pdfDownload").css("display", "block");
  $("#docXDownload").css("display", "block");

  console.log(htmlDownload);

  console.log(students);
})

function toPDF(data, fileName) {
  $("#pdfDownload").css("display", "none");
  $("#docXDownload").css("display", "none");
  $("#resetRoster").css("display", "none");
  // const doc = new jspdf.jsPDF();
  // let pageHeight = doc.internal.pageSize.getHeight();

    domtoimage.toPng(document.getElementById('htmlDocument'))
      .then(function (blob) {
          var pdf = new jspdf.jsPDF('l', 'pt', [$('#htmlDocument').width(), $('#htmlDocument').height()]);
          pdf.addImage(blob, 'PNG', 0, 0, $('#htmlDocument').width(), $('#htmlDocument').height());
          pdf.save(`${fileName}.pdf`);

          // that.options.api.optionsChanged();
      });
  // doc.html(data[0], {
  //   callback: function (doc) {
  //     // Save the PDF
  //     if (data.length > 0) {
  //       for (let i = 1; i < data.length; i++) {
  //         doc.addPage();
  //         doc.html(data[i], {
  //           margin: [10, 10, 10, 10],
  //           x: 0,
  //           y: i * pageHeight - (i * 20),
  //           width: 192, //target width in the PDF document
  //           windowWidth: 900 //window width in CSS pixels
  //         });
  //       }
  //     }
  //     doc.save(`${fileName}.pdf`);
  //   },
  //   margin: [10, 10, 10, 10],
  //   x: 0,
  //   y: 0,
  //   width: 192, //target width in the PDF document
  //   windowWidth: 900 //window width in CSS pixels
  // });
}

$('#pdfDownload').on("click", function () {
  $("#pdfDownload").css("display", "none");
  $("#docXDownload").css("display", "none");
  $("#resetRoster").css("display", "none");
  event.preventDefault();
  toPDF(htmlDownload, "WordTracingPDF");
  console.log($(htmlDownload));
})