
var fileInput = document.getElementById('csvFile');

fileInput.addEventListener('change', function(event) {
    var file = event.target.files[0];
    var fileInfo = document.getElementById('fileInfo');
    
    if (!file) {
        fileInfo.textContent = '';
        return;
    }
    
    var fileSize = (file.size / 1024).toFixed(2);
    fileInfo.innerHTML = '<strong>Selected:</strong> ' + file.name ;
    
    var reader = new FileReader();
    reader.onload = function(e) {
        var csvData = e.target.result;
        parseCSV(csvData);
    };
    reader.readAsText(file);
});

function parseCSV(data) {
    var lines = data.split('\n');
    var rows = [];
    
    for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();
        if (line !== '') {
            var columns = line.split(',');
            rows.push(columns);
        }
    }
    
    if (rows.length === 0) {
        return;
    }
    
    var thead = document.querySelector('#dataTable thead');
    var headerRow = '<tr>';
    for (var j = 0; j < rows[0].length; j++) {
        headerRow += '<th onclick="sortTable(' + j + ')">' + rows[0][j] + '</th>';
    }
    headerRow += '</tr>';
    thead.innerHTML = headerRow;
    
    var tbody = document.querySelector('#dataTable tbody');
    var bodyHTML = '';
    for (var k = 1; k < rows.length; k++) {
        bodyHTML += '<tr>';
        for (var m = 0; m < rows[k].length; m++) {
            bodyHTML += '<td>' + rows[k][m] + '</td>';
        }
        bodyHTML += '</tr>';
    }
    tbody.innerHTML = bodyHTML;
    
    sortTable(0);
}

function sortTable(columnIndex) {
    var tbody = document.querySelector('#dataTable tbody');
    var rows = tbody.querySelectorAll('tr');
    var rowsArray = [];
    
    for (var i = 0; i < rows.length; i++) {
        rowsArray.push(rows[i]);
    }
    
    rowsArray.sort(function(rowA, rowB) {
        var cellA = rowA.cells[columnIndex].textContent;
        var cellB = rowB.cells[columnIndex].textContent;
        
        var numA = parseFloat(cellA);
        var numB = parseFloat(cellB);
        
        if (!isNaN(numA) && !isNaN(numB)) {
            return numA - numB;
        } else {
            return cellA.localeCompare(cellB);
        }
    });
    
    var sortedHTML = '';
    for (var j = 0; j < rowsArray.length; j++) {
        sortedHTML += rowsArray[j].outerHTML;
    }
    tbody.innerHTML = sortedHTML;
}
