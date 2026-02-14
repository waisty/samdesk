const fs = require('fs');
const readline = require('readline');


const runReport = () => {
    const reports = [];

    const rl = readline.createInterface({
        input: fs.createReadStream('./input.txt'),
        crlfDelay: Infinity
    });

    rl.on('line', (line) => {
        const report = line.split(' ').map((levelString) => {return parseInt(levelString)});
        //console.log(report);
        //console.log(line);
        reports.push(report);
    });

    rl.on('close', () => {
        const numberOfSafeReports = getNumberOfSafeReports(reports);

        console.log(`Number of safe reports: ${numberOfSafeReports}`);
    });
}

const differByAtLeastOneAndAtMostThree = (num1, num2) => {
    const diff = Math.abs(num1 - num2);

    //console.log(`num1: ${num1}, num2: ${num2}, diff: ${diff}`);

    const differsByAtLeastOne = diff >= 1;
    const differsByAtMostThree = diff <= 3;

    return differsByAtLeastOne && differsByAtMostThree;
};

const reportIsSafe = (levels) => {
    //return true;
    let allIncreasing = true;
    let allDecreasing = true;
    let differsButNotByMuch = true;
    for(let i = 0; i < levels.length; i++){
        if(i < levels.length - 1){
            if(allIncreasing && levels[i + 1] <= levels[i]){
                allIncreasing = false;
            }
            if(allDecreasing && levels[i + 1] >= levels[i]){
                allDecreasing = false;
            }

            if(differsButNotByMuch && i > 0){
                differsButNotByMuch = differByAtLeastOneAndAtMostThree(levels[i - 1], levels[i]) && differByAtLeastOneAndAtMostThree(levels[i], levels[i + 1]);
            }
        }
    }

    const ret = (allIncreasing || allDecreasing) && differsButNotByMuch;

    //console.log(levels, ret);

    return ret;
}

const getNumberOfSafeReports = (reports) => {
    //console.log('here')
    //console.log(reports);

    let numberOfSafeReports = 0;

    for(let i = 0; i < reports.length; i++){
        const report = reports[i];

        if(reportIsSafe(report)){
            numberOfSafeReports++;
        }
        //console.log(report);
    }

    return numberOfSafeReports;
};

runReport();