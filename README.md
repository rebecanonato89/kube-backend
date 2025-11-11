# 🚀 Projeto Backend com Banco de Dados no Kubernetes

Este projeto é um exercício completo de DevOps para fazer o deploy de uma aplicação backend (Node.js) e um banco de dados (PostgreSQL) no Kubernetes.

O objetivo principal é demonstrar como containerizar uma aplicação e orquestrá-la usando as melhores práticas do Kubernetes, incluindo a gestão de configuração (ConfigMaps) e dados sensíveis (Secrets).

---

## 🛠️ Tecnologias Utilizadas

* **Backend:** Node.js com Express
* **Banco de Dados:** PostgreSQL
* **Containerização:** Docker & Dockerfile
* **Orquestração:** Kubernetes (via Minikube ou Docker Desktop)
* **Manifestos K8s:** Deployment, Service, ConfigMap, Secret

---

## 🏛️ Arquitetura da Solução no Kubernetes

Este projeto cria os seguintes recursos dentro do cluster:

1.  **Banco de Dados (PostgreSQL):**
    * `db-secret`: Um **Secret** para guardar a senha do banco de dados.
    * `db-config`: Um **ConfigMap** para guardar dados não sensíveis (host, nome do DB, utilizador).
    * `postgres-deployment`: Um **Deployment** que executa o container oficial do PostgreSQL, configurado com os valores do Secret e ConfigMap.
    * `postgres-service`: Um **Service (ClusterIP)** que expõe o banco de dados internamente. O backend usa o nome deste serviço (`postgres-service`) para se conectar.

2.  **Backend (Node.js):**
    * `backend-deployment`: Um **Deployment** que executa a imagem Docker do nosso backend (construída a partir do `Dockerfile`). Este deployment injeta os mesmos `db-secret` e `db-config` como variáveis de ambiente.
    * `backend-service`: Um **Service (NodePort)** que expõe a nossa API para o exterior do cluster, permitindo-nos testar num browser.

---

## ▶️ Como Executar (Ambiente Local com Minikube)

Siga estes passos para executar o projeto localmente.

### Pré-requisitos

* Docker (ou outro motor de container)
* Minikube (ou Docker Desktop com Kubernetes ativado)
* `kubectl` (linha de comando do Kubernetes)

### Passo 1: Construir a Imagem Docker

Primeiro, construa a imagem da aplicação Node.js:
(Substitua `rebecanonato89/kube-backend:v1` pelo seu nome de imagem)

```sh
docker build -t rebecanonato89/kube-backend:v1 .
```

### Passo 2: Corrigir o Deployment YAML

Antes de aplicar, é **essencial** editar o ficheiro `5-backend-deployment.yaml`:

1.  Mude a linha `image:` para o nome exato da imagem que criou no Passo 1.
2.  Adicione a linha `imagePullPolicy: Never`.

```yaml
# ... em 5-backend-deployment.yaml
containers:
  - name: backend-app
    # 1. Use a sua imagem real
    image: rebecanonato89/kube-backend:v1
    # 2. Adicione esta linha
    imagePullPolicy: Never
# ...
```

### Passo 3: Carregar a Imagem no Minikube

O Minikube corre numa máquina virtual separada. Precisamos de "copiar" a nossa imagem local para dentro dele:

```sh
minikube image load rebecanonato89/kube-backend:v1
```

### Passo 4: Aplicar os Manifestos K8s

Agora, aplique todos os ficheiros YAML de uma só vez:

```sh
# O ./*.yaml aplica apenas os ficheiros YAML da pasta
kubectl apply -f ./*.yaml
```

### Passo 5: Verificar o Status

Espere até que todos os pods estejam em `Running`. Pode demorar um minuto para o PostgreSQL arrancar.

```sh
kubectl get pods -w
```
> **Atenção:** Se os pods do backend ficarem em `CrashLoopBackOff`, significa que eles arrancaram antes do banco de dados. Se isso acontecer, espere o pod do `postgres` ficar `Running` e reinicie o backend:
> `kubectl rollout restart deployment backend-deployment`

### Passo 6: Testar a Aplicação

Use o comando do Minikube para criar um túnel de serviço e abrir a aplicação no seu browser:

```sh
minikube service backend-service
```

No browser que abrir, teste as duas rotas:

* `/`: Deve ver a mensagem de boas-vindas.
* `/db-test`: Deve ver uma mensagem JSON de sucesso da conexão com o banco de dados.

### Limpeza

Para apagar todos os recursos criados por este projeto:

```sh
kubectl delete -f ./*.yaml
```