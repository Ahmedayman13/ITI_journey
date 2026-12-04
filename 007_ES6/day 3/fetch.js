const tableElement = document.querySelector("table");

fetch("https://dummyjson.com/users")
	.then(function (response) {
		console.log(response); // Response object
		return response.json();
	})
	.then(function (data) {
		console.log(data);
		const { users } = data;

		// let html = "";

		// if (users.length > 0) {
		// 	html += "<thead><tr>";
		// 	for (let key in users[0]) {
		// 		html += `<th>${key}</th>`;
		// 	}
		// 	html += "</tr></thead>";

		// 	html += "<tbody>";
		// 	for (let user of users) {
		// 		html += "<tr>";
		// 		for (let k in user) {
		// 			html += `<td>${user[k]}</td>`;
		// 		}
		// 		html += "</tr>";
		// 	}
		// 	html += "</tbody>";

		// 	tableElement.innerHTML = html;
		// }

		let randomId = Math.floor(Math.random() * users.length) + 1;

		return fetch(`https://dummyjson.com/users/${randomId}`);
	})
	.then(function (response2) {
		return response2.json();
	})
	.then(function (data2) {
		console.log(data2);
		d = data2;
	})
	.catch((error) => console.error(error))
	.finally(() => console.log("End of promises chain"));
