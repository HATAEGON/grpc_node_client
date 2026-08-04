# grpc_node_client

`RobotService` gRPC 서버(`localhost:50051`)에 붙는 최소 Node.js gRPC 클라이언트입니다. 학습용 프로젝트로, 이 저장소에는 서버 구현/테스트/빌드 도구가 포함되어 있지 않습니다.

## 설치

```
npm install
```

## 실행

`robot_service.proto`를 구현하는 gRPC 서버가 `localhost:50051`에서 먼저 떠 있어야 합니다.

```
node client.js
```

`GetStatus`(단일 응답)와 `StreamStatus`(서버 스트리밍) 두 RPC를 순서대로 호출하고 결과를 콘솔에 출력합니다.

## 구조

- `robot_service.proto` — `RobotService` gRPC 서비스와 `RobotRequest`/`RobotStatus` 메시지를 정의하는 RPC 계약의 단일 소스입니다.
- `client.js` — `@grpc/proto-loader`로 proto 파일을 런타임에 로드하고(코드 생성 단계 없음), `@grpc/grpc-js`로 클라이언트를 만들어 insecure(TLS 없음) 연결로 서버를 호출합니다.
