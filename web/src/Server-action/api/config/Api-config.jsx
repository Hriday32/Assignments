import {
  useQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { toast } from "react-toastify";
import { apiClient } from '@/utils/ApiGateway';
import { PostErrorConfig } from '@/Server-action/error-config/Errorconfig';

// /**
//  * Creates a set of API hooks for a specific entity
//  * @param entityName - The name of the entity (used in API paths and query keys)
//  * @param entityNameFormatted - The formatted name for toast messages
//  * @param additionalQueriesToInvalidate - Additional query keys to invalidate on mutations
//  * @returns Object containing all the CRUD operation hooks for the entity
//  */

export function createApiConfig(
  entityName,
  entityNameFormatted,
  additionalQueriesToInvalidate=[]
){
    /**
   * Helper function to invalidate both the entity query and any additional queries
   */
  const invalidateQueries = (QueryClient) =>{
    //Always invalidate the primary entity
    QueryClient.invalidateQueries({queryKey:[entityName]});

    //Invalidate each additional query key if provided
    if(additionalQueriesToInvalidate.length > 0) {
      additionalQueriesToInvalidate.forEach((queryKey)=>{
        QueryClient.invalidateQueries({queryKey:[queryKey]});
      })
    }
  }
  const useGetAll = (
    queryParams,
    options
  ) => {
    // Create a stable query key by stringifying the params
    const stableQueryKey = queryParams ? JSON.stringify(queryParams):"all";

    return useQuery({
      queryKey:[entityName, stableQueryKey],
      queryFn:async () => {
        const response = await apiClient.get(`/${entityName}`,{
          params:queryParams,
        })
        return response.data;
      },
      ...options,
    })
  };

  const useGetById = (id) => {
    return useQuery({
      queryKey:[entityName,id],
      queryFn: async () => {
        const {data} = await apiClient.get(`/${entityName}/${id}`);
        return data?.data
      },
      enabled: !!id,
    })
  };

  const useCreate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async(entityData)=>{
      return apiClient.post(`${entityName}`,entityData);
    },
    
    onSuccess: () => {
      invalidateQueries(queryClient);
      // if (entityName !== "shiftassigned") {
      //   toast.success(`${entityNameFormatted} Created Successfully`);
      // }
    },

    onError: (error) => {
      toast.dismiss();

      let errorMessage = `Error Creating ${entityNameFormatted}`;
      if(error){
        errorMessage = error || PostErrorConfig({
          error, entityNameFormatted
        })
      }
      toast.error(errorMessage);
    },
    retry:false,

    onMutate: () => {
      toast.dismiss();
    },
  });
  };

  const useUpdate = () =>{
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: async ({entityData,_id}) =>{
       try{
        const response = await apiClient.patch(`${entityName}/${_id}`,entityData);
        return response.data;
       } catch (err) {
        //Directly throw the raw error to preserve its structure
        console.log("Original error in mutationFn:",err);
        throw err;
       }
      },
      onSuccess: () => {
        invalidateQueries(queryClient);
        // toast.success(`${entityNameFormatted} Updated Successfully`);
      },
      onError: (error) =>{
     console.log("Error Type:", typeof error);
     console.log("Full error",error);

     console.log(error?.error, "errrrorrss");
     //Handle string error

     if(error){
      toast.error(error);
      return;
     }
     // Handle axios error 
     if(error.response?.data){
      const errorData = error.response.data;
      console.log("Error response data:", errorData);

      if(
        errorData.error && 
        Array.isArray(errorData.error) &&
        errorData.error.length > 0
      ){
        toast.error(errorData.error[0].message);
        return;
      }

      //Fall to general message
      if (errorData.message) {
            toast.error(errorData.message);
            return;
          }
     }
     // Direct access attempt if the error might be the response itself
      if (
          error.error &&
          Array.isArray(error.error) &&
          error.error.length > 0
        ) {
          toast.error(error.error[0].message);
          return;
        }
        // Last resort
        toast.error(`Error Updating ${entityNameFormatted}`);
      },
      retry: false,
      onMutate: () => {
        toast.dismiss();
      },
    });
  };

  const useDelete = () =>{
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: async(id)=>{
        await apiClient.delete(`${entityName}?id=${id}`);
      },
      onSuccess: () => {
        invalidateQueries(queryClient);
        toast.success(`${entityNameFormatted} Deleted Successfully`);
      }, 
       onError: () => {
        toast.error(`Error Deleting ${entityNameFormatted}`);
      }
    })
  }

  // DELETE entity with query params (alternative)
  // const useDeleteWithQuery = () => {
  //   const queryClient = useQueryClient();
  //   return useMutation({
  //     mutationFn: async (queryParams) => {
  //       await apiClient.delete(`${entityName}, {
  //         params: queryParams,
  //       }`);
  //     },
  //     onSuccess: () => {
  //       invalidateQueries(queryClient);
  //       toast.success(`${entityNameFormatted} Deleted Successfully`);
  //     },
  //     onError: () => {
  //       toast.error(`Error Deleting ${entityNameFormatted}`);
  //     },
  //   });
  // };
    const useDeleteByQuery = () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: async (queryParams) => {
        await apiClient.delete(`${entityName}`, {
          params: queryParams,
        });
      },
      onSuccess: () => {
        invalidateQueries(queryClient);
        toast.success(`${entityNameFormatted} Deleted Successfully`);
      },
      onError: () => {
        toast.error(`Error Deleting ${entityNameFormatted}`);
      },
    });
  };

  
    return {
      // useDeleteWithQuery,
      useDeleteByQuery,
    useGetAll,
    useGetById,
    useCreate,
    useUpdate,
    useDelete,
  };
}

