import { clients } from '@/lib/site-data'

export function Clients() {
  return (
    <section
      id="khach-hang"
      aria-labelledby="clients-title"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pt-20 pb-14 md:pt-24">
        <h2
          id="clients-title"
          className="text-center text-sm font-medium text-muted-foreground"
        >
          Khách hàng & đối tác tin tưởng đồng hành cùng MPHR
        </h2>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {clients.map((name) => (
            <li
              key={name}
              className="flex items-center justify-center text-center text-lg font-bold tracking-tight text-muted-foreground/70 transition-colors hover:text-primary md:text-xl"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
