# Publicar a Corte Nobre no GitHub Pages

O repositório guarda o código-fonte. A cada envio para a branch `main`, o GitHub Actions instala as dependências, gera o site em `dist/` e envia o resultado ao GitHub Pages. O workflow lê o endereço oficial do site, inclusive o subdiretório do repositório, para ajustar os caminhos de imagens, fontes e scripts.

## 1. Crie o repositório no GitHub

1. Entre no GitHub e selecione **New repository**.
2. Escolha um nome, por exemplo `corte-nobre`. Se estiver no GitHub Free, selecione **Public** para usar o Pages.
3. Crie o repositório vazio. Deixe desmarcadas as opções de adicionar README, licença e `.gitignore`.
4. Na tela do repositório, copie o endereço HTTPS, que terá o formato `https://github.com/SEU-USUARIO/corte-nobre.git`.

[Documentação do GitHub sobre enviar código local](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)

## 2. Envie os arquivos do projeto

Abra o terminal na pasta que contém `package.json`. Substitua `SEU-USUARIO` e `corte-nobre` pelo usuário e nome reais do seu repositório:

```powershell
git init -b main
git add .
git status --short
git commit -m "Preparar Corte Nobre para GitHub Pages"
git remote add origin https://github.com/SEU-USUARIO/corte-nobre.git
git push -u origin main
```

Ao conferir o `git status`, verifique a presença de `.github/workflows/deploy-pages.yml`, `src/`, `public/` e `pnpm-lock.yaml`. O `.gitignore` exclui `node_modules/`, `dist/` e arquivos locais de ambiente. O Git pode pedir autenticação na primeira vez que você enviar arquivos.

Se o projeto já estiver em um repositório local conectado ao GitHub, confira o destino com `git remote -v` e use os comandos da seção **Atualizar o site**. Se o repositório remoto já tiver commits e você ainda estiver usando uma pasta separada, clone o repositório primeiro e copie os arquivos do projeto para dentro do clone, incluindo a pasta oculta `.github/`.

## 3. Ative o GitHub Pages e publique

1. No repositório, vá a **Settings → Pages**.
2. Em **Build and deployment**, selecione **GitHub Actions** no campo **Source**.
3. Abra a aba **Actions** e selecione **Publicar no GitHub Pages**. Se o primeiro envio rodou antes de o Pages estar ativo, clique em **Run workflow**, selecione a branch **main** e confirme.
4. Quando a execução terminar, volte a **Settings → Pages** e clique em **Visit site**. O endereço também aparece na execução do workflow.

Para um repositório chamado `corte-nobre`, o endereço público costuma ser `https://SEU-USUARIO.github.io/corte-nobre/`. Use o endereço que aparece em **Settings → Pages**.

[Configurar a origem de publicação no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Deploy de projetos Vite no GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages)

## 4. Atualize o site

Faça suas alterações na pasta do projeto. Por exemplo, edite [`src/data.ts`](src/data.ts) para atualizar preços ou horários. Depois, envie um novo commit:

```powershell
git add .
git commit -m "Atualizar o site"
git push
```

Acompanhe a publicação na aba **Actions**. Se houver erro, abra a etapa marcada em vermelho. Em caso de página 404 no primeiro acesso, confira se a publicação terminou e se você abriu o endereço exibido em **Settings → Pages**, com o nome do repositório no caminho.

O site publicado continua sendo uma demonstração. O link pode ser compartilhado e a página mantém a instrução de não indexação. As configurações comerciais estão descritas no [README](README.md).

