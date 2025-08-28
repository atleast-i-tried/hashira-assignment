const fs = require("fs");
const bigInt = require("big-integer");

// quick and dirty file read
function readFileJson(path) {
    let raw = fs.readFileSync(path, "utf8");
    return JSON.parse(raw);
}

// lagrange interpolation
function lagrange(points, k) {
    let secret = bigInt(0);

    for (let j=0;j<k;j++) {
        let xj = bigInt(points[j].x);
        let yj = points[j].y;
        let term = bigInt(1);

        for (let m=0;m<k;m++) {
            if (m!==j) {
                let xm = bigInt(points[m].x);
                term = term.multiply(xm.negate())
                           .divide(xj.subtract(xm));
            }
        }
        secret = secret.add(yj.multiply(term));
    }
    return secret;
}

try {
    let data = readFileJson("input1.json");
    let n = data.keys.n;
    let k = data.keys.k;

    console.log("n:", n);
    console.log("k:", k);

    let pts = [];
    for (let key in data) {
        if (key === "keys") continue;
        let px = parseInt(key);
        let yStr = data[key].value;
        let base = parseInt(data[key].base);
        let py = bigInt(yStr, base);
        pts.push({x: px, y: py});
        if (pts.length >= k) break;
    }

    console.log("Secret Code:");
    for (let p of pts) {
        console.log("  (x=" + p.x + ", y=" + p.y.toString() + ")");
    }

    let final = lagrange(pts, k);
    console.log("Final Secret (C) =>", final.toString());

} catch(err) {
    console.log("oops error:", err.message);
    process.exit(1);
}
