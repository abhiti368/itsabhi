import sanityClient from '@sanity/client';

export default sanityClient({
  projectId: "YOUR_PROJECT_ID", // sanity dashboard se
  dataset: "production", // ya tumhara dataset name
  apiVersion: "2025-08-15", // today's date
  useCdn: true
});
