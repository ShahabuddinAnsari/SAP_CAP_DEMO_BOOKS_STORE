const cds = require('@sap/cds')
const { Books } = cds.entities ('sap.capire.bookshop')
class CatalogService extends cds.ApplicationService { 
    init() {
     
    this.after ('READ', 'Books', results => results.forEach (book => {
        console.log("============================= inside = this.after() ");
        if (book.stock > 111) book.title += ` -- 11% discount!`
    }));

    // Action handler for submitOrder
    this.on ('submitOrder', async req => {
        let { book:id, quantity } = req.data
        let affected = await UPDATE (Books,id)
        .with `stock = stock - ${quantity}`
        .where `stock >= ${quantity}`
        if (!affected) req.error `${quantity} exceeds stock for book #${id}`
    })

  return super.init()
}}
module.exports = CatalogService ;