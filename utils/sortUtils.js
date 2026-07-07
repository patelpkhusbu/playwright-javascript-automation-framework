class SortUtils {
    static sortStringsAZ(items) {
        return [...items].sort();
    }

    static sortStringsZA(items) {
        return [...items].sort().reverse();
    }

    static sortNumbersLowToHigh(items) {
        return [...items].sort((a, b) => a - b);
    }

    static sortNumbersHighToLow(items) {
        return [...items].sort((a, b) => b - a);
    }
}

module.exports = { SortUtils };