const cl = console.log;
const postContainer = document.getElementById("postContainer");
$(function () {
  $('[data-toggle="tooltip"]').tooltip()
})
let result = ``;
for(let i = 0; i < posts.length; i++){
	result += `
	            <div class="col-md-4 mb-4">
				   <div class="card postcard h-100">
				       <div class="card-header">
					      <h3 class="m-0"  data-toggle="tooltip" data-placement="top" title="${posts[i].title}">${posts[i].title}</h3>
					   </div>
					   <div class="card-body">
					      <p>${posts[i].body} 
						  </p>
					   </div>
					   <div class="card-footer text-right d-flex justify-content-between">
					      <button class="btn btn-primary">Edit</button>
						  <button class="btn btn-danger">Delete</button>
					   </div>
				   </div>
				</div>
	          `
}
postContainer.innerHTML = result;