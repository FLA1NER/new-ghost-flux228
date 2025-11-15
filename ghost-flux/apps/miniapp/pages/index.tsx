import Link from 'next/link'
export default function Home(){
  return (
    <div className="min-h-screen bg-black text-white p-6 font-mono">
      <h1 className="text-4xl font-bold mb-4 text-neon-blue">Ghost FluX</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <Link href="/case"><a className="button-neon">Кейсы</a></Link>
        <Link href="/roulette"><a className="button-neon">Рулетка</a></Link>
        <Link href="/inventory"><a className="button-neon">Инвентарь</a></Link>
        <Link href="/bonus"><a className="button-neon">Бонус</a></Link>
        <Link href="/balance"><a className="button-neon">Баланс</a></Link>
        <Link href="/channel"><a className="button-neon">Канал</a></Link>
      </div>
    </div>
  )
}
