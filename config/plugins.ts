export default ({ env }: any) => ({
  'users-permissions': {
    config: {
      jwtManagement: 'refresh',
      sessions: {
        httpOnly: true,
      },
    },
  },
  upload: {
    config: {
      provider: 'aws-s3',
      providerOptions: {
        baseUrl: env('AWS_BASE_URL'),
        s3Options: {
          credentials: {
            accessKeyId: env('AWS_ACCESS_KEY_ID'),
            secretAccessKey: env('AWS_ACCESS_SECRET'),
          },
          region: env('AWS_REGION', 'eu-west-1'),
          endpoint: env('AWS_ENDPOINT'),
          forcePathStyle: true,          // обязательно для Supabase
          params: {
            Bucket: env('AWS_BUCKET'),
            ACL: 'public-read',
          },
        },
      },
    },
  },
});