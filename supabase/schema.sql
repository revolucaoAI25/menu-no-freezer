-- Menu no Freezer: etapas do funil para o painel (/admin).
-- Pode rodar no mesmo projeto Supabase do ID Pet e da Casa dos Números (tabelas com prefixo mnf_). Rodar tudo de uma vez no SQL Editor.

create table if not exists mnf_eventos (
  id bigint generated always as identity primary key,
  sessao text not null,
  evento text not null,
  utm_source text,
  utm_campaign text,
  utm_content text,
  criado_em timestamptz not null default now(),
  unique (sessao, evento)
);
create index if not exists mnf_eventos_criado on mnf_eventos (criado_em desc);

-- Só o servidor (chave secreta) acessa.
alter table mnf_eventos enable row level security;

-- Visitantes únicos por etapa no período (opcionalmente por campanha ou anúncio).
create or replace function mnf_funil(desde timestamptz, ate timestamptz default now(), campanha text default null, anuncio text default null)
returns table (evento text, sessoes bigint)
language sql stable as $$
  select e.evento, count(distinct e.sessao)
  from mnf_eventos e
  where e.criado_em >= desde and e.criado_em < ate
    and (campanha is null or e.utm_campaign = campanha)
    and (anuncio is null or e.utm_content = anuncio)
  group by e.evento
$$;

-- Campanhas/anúncios com mais visitantes no período.
create or replace function mnf_origens(desde timestamptz, ate timestamptz default now())
returns table (utm_campaign text, utm_content text, sessoes bigint, checkouts bigint)
language sql stable as $$
  select coalesce(e.utm_campaign, '(sem campanha)'), coalesce(e.utm_content, '(sem anúncio)'),
         count(distinct e.sessao) filter (where e.evento = 'abertura'),
         count(distinct e.sessao) filter (where e.evento = 'checkout')
  from mnf_eventos e
  where e.criado_em >= desde and e.criado_em < ate
  group by 1, 2
  order by 3 desc
  limit 30
$$;

-- Limpeza opcional: delete from mnf_eventos where criado_em < now() - interval '120 days';
