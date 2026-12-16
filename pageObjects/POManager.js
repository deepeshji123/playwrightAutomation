const { loginPage } = require('./loginPage');
const { dashboardPage } = require('./dashboardPage');
const { ordersHistoryPage } = require('./orderHistoryPage');
const { orderReviewPage } = require('./orderReviewPage');
const { cartPage } = require('./cartPage');
class POManager {
    constructor(page) {
        this.page = page;
        this.loginPage = new loginPage(this.page);
        this.dashboardPage = new dashboardPage(this.page);
        this.ordersHistoryPage = new ordersHistoryPage(this.page);
        this.ordersReviewPage = new orderReviewPage(this.page);
        this.cartPage = new cartPage(this.page);


    }

    getLoginPage() {
        return this.loginPage;
    }

    getCartPage() {
        return this.cartPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }
    getOrdersHistoryPage() {
        return this.ordersHistoryPage;
    }

    getOrdersReviewPage() {
        return this.ordersReviewPage;
    }
}
module.exports = { POManager };