import Express from 'express'

export const discountRouter = Express.Router()

discountRouter.get('/', (req, res) => {
    res.send('Discounts route')
})