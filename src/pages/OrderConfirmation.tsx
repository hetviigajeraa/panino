import { motion } from 'framer-motion'
import { Link, Navigate, useParams } from 'react-router-dom'
import { OrderSummary } from '../components/OrderStatus'
import { findOrder } from '../data/orders'

export default function OrderConfirmation() {
  const order = findOrder(useParams().id ?? '')
  if (!order) return <Navigate to="/track" replace />
  return (
    <div className="bg-emerald text-white">
      <div className="wrap max-w-3xl py-14 text-center">
        <motion.p initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: -4 }} transition={{ type: 'spring', damping: 12 }} className="display inline-block bg-white px-4 py-2 text-xl text-emerald">
          Demo order
        </motion.p>
        <h1 className="display mt-5 text-6xl text-butter sm:text-8xl">Your order is in!</h1>
        <p className="mx-auto mt-4 max-w-md text-lg">Your food will be prepared for your selected pickup time. Collect it at the Panino counter.</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-white/70">Prototype only: this order is saved in your browser and has not reached café staff.</p>
        <div className="mt-8">
          <OrderSummary order={order} />
        </div>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to={`/track/${order.id}`} className="btn btn-butter">Track order</Link>
          <Link to="/menu" className="btn btn-outline">Back to menu</Link>
        </div>
      </div>
    </div>
  )
}
