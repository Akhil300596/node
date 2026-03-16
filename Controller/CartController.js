const Cart = require("../Model/Cartdb");
const { sendMail } = require("./sendMail");

exports.addToCart = async (req, res) => {
  const id = req.userDetail.id;
  const { product, quantity } = req.body;
  let cart = await Cart.findOne({ user: id });
  if (!cart) {
    cart = new Cart({
      user: id,
      items: [],
    });
  }
  const itemIndex = cart.items.findIndex((item) => item.product === product);
  if (itemIndex > -1) {
    cart.items[itemIndex].quantity += quantity;
  } else {
    cart.items.push({
      product,
      quantity,
    });
  }
  await cart.save();

  const cartData = await Cart.findOne({
    user: id,
  })
    .populate("user", "name email")
    .populate("items.product", "title image price");

  console.log( cartData.items);
  sendMail(cartData.user.email, cartData.user.name, cartData.items);

  res.status(200).json({
    message: "product added to cart and sent mail",
    cartData
  });
};

/*
{
user:{
id:,
name
email
},
items:[
{product},{quntityu}
]
}

*/

exports.getCart = async (req, res) => {
  const id = req.userDetail.id;
  const cart = await Cart.findOne({
    user: id,
  })
    .populate("user", "name email")
    .populate("items.product", "name");
  res.json(cart);
};
