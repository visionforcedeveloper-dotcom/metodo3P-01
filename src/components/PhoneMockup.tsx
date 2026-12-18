import { BarChart3, Heart, Link2, MessageCircle, Package, Play, Share2, Video } from "lucide-react";

/**
 * Mockup de smartphone construído em CSS puro (sem imagens externas),
 * exibindo uma interface ilustrativa de vídeo curto com produto
 * e link de afiliado. Todos os elementos são exemplos ilustrativos.
 */
export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[320px]" aria-hidden>
      {/* Halo de fundo */}
      <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-salmon/20 blur-3xl" />

      <div className="animate-float-slow rounded-[2.75rem] border border-white/15 bg-gradient-to-b from-wine to-ink p-2 shadow-card">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-[#1a1420]">
          {/* Notch */}
          <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-black/80" />

          {/* Barra de status */}
          <div className="flex items-center justify-between px-6 pt-3 text-[10px] font-medium text-white/70">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span className="block h-1.5 w-1.5 rounded-full bg-salmon" />
              4G
            </span>
          </div>

          {/* Área do vídeo (ilustrativa) */}
          <div className="relative mt-2 aspect-[9/16]">
            <div className="absolute inset-0 bg-gradient-to-br from-wine via-ink to-black" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />

            {/* Selo de vídeo curto */}
            <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-[10px] font-semibold text-blush backdrop-blur">
              <Video className="h-3 w-3" />
              Vídeo curto
            </div>

            {/* Núcleo ilustrativo do produto */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-salmon/30 bg-salmon/10 shadow-glow">
                <Package className="h-10 w-10 text-salmon" />
              </div>
            </div>

            {/* Ações laterais */}
            <div className="absolute bottom-28 right-3 flex flex-col items-center gap-4 text-white/80">
              <span className="flex flex-col items-center gap-1 text-[9px]">
                <Heart className="h-5 w-5" />
                curtir
              </span>
              <span className="flex flex-col items-center gap-1 text-[9px]">
                <MessageCircle className="h-5 w-5" />
                comentar
              </span>
              <span className="flex flex-col items-center gap-1 text-[9px]">
                <Share2 className="h-5 w-5" />
                compartilhar
              </span>
            </div>

            {/* Mini gráfico de desempenho */}
            <div className="absolute right-3 top-4 flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-[9px] text-blush backdrop-blur">
              <BarChart3 className="h-3 w-3" />
              indicadores
            </div>

            {/* Card de produto com link */}
            <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-black/60 p-3 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-salmon/40 to-blush/20">
                  <Play className="h-4 w-4 text-blush" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-white">Produto em destaque</p>
                  <p className="text-[10px] text-white/50">exemplo ilustrativo</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-salmon to-blush py-2 text-[11px] font-bold text-ink">
                <Link2 className="h-3.5 w-3.5" />
                Link de afiliado
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
