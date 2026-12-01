import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { PricePoint } from '../types/stock'
import { formatPrice } from '../utils/format'

interface PriceChartProps {
  data: PricePoint[]
  isUp: boolean
}

export function PriceChart({ data, isUp }: PriceChartProps) {
  if (data.length < 2) {
    return (
      <div
        role="status"
        className="flex h-72 items-center justify-center text-center text-sm text-ink-muted"
      >
        Aún no hay suficiente historial para dibujar el gráfico.
      </div>
    )
  }
  const color = isUp ? '#6ee7a8' : '#f87171'

  return (
    <div
      className="h-72 w-full sm:h-80"
      role="img"
      aria-label="Gráfico de evolución del precio"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#262629" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fill: '#a1a1aa', fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            minTickGap={40}
          />
          <YAxis
            domain={['auto', 'auto']}
            tick={{ fill: '#a1a1aa', fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value: number) => `$${value.toFixed(0)}`}
            width={56}
          />
          <Tooltip
            cursor={{ stroke: color, strokeDasharray: '4 4' }}
            contentStyle={{
              background: '#1c1c1e',
              border: '1px solid #262629',
              borderRadius: 12,
            }}
            labelStyle={{ color: '#a1a1aa' }}
            formatter={(value) => formatPrice(Number(value))}
          />
          <Area
            type="monotone"
            dataKey="close"
            stroke={color}
            strokeWidth={2.5}
            fill="url(#priceFill)"
            activeDot={{ r: 6, fill: color, stroke: '#0b0b0c', strokeWidth: 3 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}