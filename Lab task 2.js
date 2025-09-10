function SolveThis(obj) {
    let res = {};

    for (let key in obj) {
        let value = obj[key]; 

        switch (key) {
            case "sum":
                res[key] = value.reduce((a, b) => a + b, 0);
                break;

            case "max":
                res[key] = Math.max(...value);
                break;

            case "min":
                res[key] = Math.min(...value);
                break;

            case "round":
                res[key] = Math.round(value[0]);
                break;

            case "abs":
                res[key] = Math.abs(value[0]);
                break;

            case "ceil":
                res[key] = Math.ceil(value[0]);
                break;

            case "floor":
                res[key] = Math.floor(value[0]);
                break;

            case "random":
                
                res[key] = Math.floor(Math.random() * (value[0] || 1));
                break;

            default:
                res[key] = "Unknown operation!";
        }
    }

    return res;
}


console.log(
    SolveThis({
        sum: [3, 2, 4],
        max: [2, 4, 3, 5],
        min: [5, 3, 4, 3],
        round: [4.7],
        abs: [-15],
        ceil: [4.2],
        floor: [4.9],
        random: [10]
    })
);

