# AGENTS.md — Soundscape

Projeto ligado ao Sky-Forge (sessão `soundscape`). Humanos aprovam merge; agentes executam via PR.

## Visão

Base bioacústica territorial **distribuída e colaborativa**: nós (habitantes / dispositivos com microfone) alimentam um índice coletivo; mapa colorido e API enxuta são faces da mesma base.

## Stack (inicial)

| Área | Escolha |
|------|---------|
| Monorepo | pnpm workspaces |
| API | Hono + Node (`apps/api`) |
| Web | Vite + TypeScript (`apps/web`) |
| Tipos | `@soundscape/core` |
| Contrato | `openapi/soundscape.v0.yaml` |

## Princípios

- Spec-before-code (quando houver `spec/` do Sky-Forge)
- Privacidade de áudio por padrão
- Mapa acessível: cor + legenda textual
- Testes em todo PR que mexe em API/core

## Comandos

```powershell
pnpm install
pnpm dev:api
pnpm dev:web
pnpm test
```

## Sky-Forge

Após `sky link`:

```powershell
./scripts/sky.ps1 status
./scripts/sky.ps1 pull-spec
```

## ARAH Harness (opcional)

Perfil ainda exploratório no forge (`tier: not_applicable`). Quando a arquitetura amadurecer, considerar [ARAH Harness](https://github.com/sraphaz/arah-harness) para specs, agentes e CI agentic.
