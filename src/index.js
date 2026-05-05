const arrGroups = [
    "FE2021-5",
    "Fe2020-2",
    "FD2021",
    "fD2022-1",
    "FE2020-3",
    "FD2020/2",
    "fe2021-3",
    "FD2020$5",
    "FE2008-52",
    "FU2008-3",
    "Fm2008-23",
    "FM2022-1",
];

function correctGroups(array) {
    const result = {
        success: [],
        error: [],
    };
    const regExp = /^(?:FD|FM|FE|fd|fm|fe)20\d{2}(?:-\d+)?$/;
    for (const group of array) {
        if (regExp.test(group)) {
            result.success.push(group);
        } else {
            result.error.push(group);
        }
    }
    return result;
}

const { success: correct, error: incorrect } = correctGroups(arrGroups);
console.log(`Correct group name: ${correct}`);
console.log(`Incorrect group name: ${incorrect}`);
