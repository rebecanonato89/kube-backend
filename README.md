# Kube Backend

Laboratório técnico para executar uma API **Node.js/Express** com **PostgreSQL** em um cluster Kubernetes local.

O objetivo é demonstrar conceitos básicos de containerização, configuração e comunicação entre serviços no Kubernetes sem apresentar o projeto como infraestrutura de produção.

## O que este projeto demonstra

- Containerização de uma API Node.js com Docker.
- Deploy separado para backend e PostgreSQL.
- Comunicação interna via Kubernetes Service.
- Configuração com ConfigMap e Secret.
- Exposição da API por Service.
- Execução local em Minikube ou Kubernetes do Docker Desktop.

## Stack

- Node.js
- Express
- PostgreSQL
- Docker
- Kubernetes
- Minikube

## Arquitetura

```text
Cliente
  |
  v
backend-service
  |
  v
backend-deployment
  |
  v
postgres-service
  |
  v
postgres-deployment
```

Configuração da aplicação e banco é separada em `ConfigMap` e `Secret` para demonstrar a injeção de variáveis de ambiente no cluster.

## Executando localmente

### Pré-requisitos

- Docker
- Minikube ou Docker Desktop com Kubernetes
- kubectl

### 1. Build da imagem

```bash
docker build -t rebecanonato89/kube-backend:v1 .
```

### 2. Carregue a imagem no Minikube

```bash
minikube image load rebecanonato89/kube-backend:v1
```

Certifique-se de que o manifesto do backend usa a mesma imagem e, no fluxo local com Minikube, `imagePullPolicy: Never`.

### 3. Aplique os manifestos

```bash
kubectl apply -f ./*.yaml
```

### 4. Acompanhe os pods

```bash
kubectl get pods -w
```

### 5. Acesse a API

```bash
minikube service backend-service
```

Rotas de demonstração:

- `/` — verifica a API.
- `/db-test` — verifica a conexão com PostgreSQL.

## Limpeza

```bash
kubectl delete -f ./*.yaml
```

## Escopo

Este repositório é um laboratório de infraestrutura local. Ele não pretende demonstrar um cluster de produção completo: não inclui, por exemplo, autoscaling, ingress, observabilidade, políticas de rede, gestão externa de segredos ou alta disponibilidade do banco.

Portfólio: [rebecanonato89.dev](https://rebecanonato89.dev)
