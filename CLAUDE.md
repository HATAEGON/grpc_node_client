# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A minimal Node.js gRPC client (`client.js`) that connects to a `RobotService` gRPC server on `localhost:50051`. This is a study/learning project, not a production service — there is no server implementation, test suite, or build step in this repo.

## Commands

- Run the client: `node client.js` (requires a gRPC server implementing `robot_service.proto` listening on `localhost:50051`)
- Install dependencies: `npm install`
- No test suite is configured (`npm test` is a placeholder that exits with an error)
- No lint/build tooling is configured

## Architecture

- `robot_service.proto` — defines the `RobotService` gRPC service (`GetStatus` unary call, `StreamStatus` server-streaming call) and the `RobotRequest`/`RobotStatus` messages. This is the single source of truth for the RPC contract.
- `client.js` — loads the proto file at runtime via `@grpc/proto-loader` (no code generation step), builds a client with `@grpc/grpc-js`, and calls `GetStatus` with an insecure (no TLS) connection.

The `.proto` file's trailing comment (`python -m grpc_tools.protoc ...`) suggests this proto is shared with a separate Python server/client counterpart not present in this repo.
