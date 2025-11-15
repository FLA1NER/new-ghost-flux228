import type { NextApiRequest, NextApiResponse } from 'next'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)

const gifts = [
  { name:'🧸', price:15, weight:34.5 },
  { name:'💝', price:15, weight:34.5 },
  { name:'🌹', price:25, weight:7.5 },
  { name:'🎁', price:25, weight:7.5 },
  { name:'🚀', price:50, weight:5 },
  { name:'🍾', price:50, weight:5 },
  { name:'🏆', price:100, weight:2.5 },
  { name:'💍', price:100, weight:2.5 },
  { name:'❔', price:0, weight:1 }
]

function getRandomGift(){
  const rand = Math.random()*100
  let acc = 0
  for(const g of gifts){
    acc += g.weight
    if(rand <= acc) return g
  }
  return gifts[0]
}

export default async function handler(req:NextApiRequest,res:NextApiResponse){
  if(req.method !== 'POST'){ res.status(405).end(); return }
  const { user_id } = req.body
  if(!user_id){ res.status(400).json({error:'user_id required'}); return }
  const gift = getRandomGift()
  await supabase.from('inventory').insert({user_id,gift_type:gift.name,gift_price:gift.price})
  await supabase.from('users').update({stars_balance: supabase.raw('stars_balance - 50')}).eq('id',user_id)
  res.status(200).json({gift})
}
