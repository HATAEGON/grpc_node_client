// client.js
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const packageDef = protoLoader.loadSync('robot_service.proto', {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});
const grpcObject = grpc.loadPackageDefinition(packageDef);

const client = new grpcObject.RobotService(
  'localhost:50051',
  grpc.credentials.createInsecure()
);

client.GetStatus({ robot_id: 'robot1' }, (err, response) => {
  if (err) {
    console.error('에러:', err.message);
    return;
  }
  console.log('받은 상태:', response);
});

const call = client.StreamStatus({ robot_id: 'robot1' });

call.on('data', (response) => {
  console.log('스트림 데이터:', response);
});
call.on('end', () => {
  console.log('스트림 종료');
});
call.on('error', (err) => {
  console.error('스트림 에러:', err.message);
});
