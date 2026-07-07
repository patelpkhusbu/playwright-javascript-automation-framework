class PriceUtils {
    static convertPriceToNumber(priceText) {
        return Number(priceText.split('$')[1]);
    }

    static convertPricesToNumbers(priceTexts) {
        return priceTexts.map(price => this.convertPriceToNumber(price));
    }

    static calculateTotal(prices) {
        return prices.reduce((sum, price) => sum + price, 0);
    }
}

module.exports = { PriceUtils };