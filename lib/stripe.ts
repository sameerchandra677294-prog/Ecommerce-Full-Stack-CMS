
import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_API_KEY!,{
    apiVersion : "2026-12-16.endive",
    typescript : true,
})