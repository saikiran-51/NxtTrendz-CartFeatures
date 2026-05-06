// Write your code here
import {Component} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import CartContext from '../../context/CartContext'

import './index.css'

class CartSummary extends Component {
  state = {
    selectedPayment: '',
    orderPlaced: false,
  }

  onSelectPayment = event => {
    this.setState({selectedPayment: event.target.value})
  }

  onConfirmOrder = () => {
    this.setState({orderPlaced: true})
  }

  render() {
    const {selectedPayment, orderPlaced} = this.state

    return (
      <CartContext.Consumer>
        {value => {
          const {cartList} = value

          let totalOrderPrice = 0
          cartList.forEach(eachCartItem => {
            totalOrderPrice += eachCartItem.price * eachCartItem.quantity
          })

          return (
            <>
              <div className="cart-summary-container">
                <h1 className="order-total-value">
                  <span className="order-total-label">Order Total:</span> Rs{' '}
                  {totalOrderPrice}/-
                </h1>
                <p className="total-items">{cartList.length} Items in cart</p>

                <Popup
                  modal
                  trigger={
                    <button type="button" className="checkout-button">
                      Checkout
                    </button>
                  }
                  onOpen={() =>
                    this.setState({selectedPayment: '', orderPlaced: false})
                  }
                  className="popup-view"
                >
                  {close => (
                    <div className="popup-container">
                      <button
                        type="button"
                        className="popup-close-button"
                        onClick={close}
                      >
                        X
                      </button>

                      {orderPlaced ? (
                        <div className="order-succuss-contianer">
                          <p className="order-succuss-msg">
                            Your order has been placed successfully
                          </p>
                        </div>
                      ) : (
                        <>
                          <h1 className="popup-title">Payment</h1>

                          <div className="payment-methods-container">
                            <h2 className="payment-methods-title">
                              Select Payment Method
                            </h2>

                            <div className="payment-option">
                              <input
                                type="radio"
                                id="card"
                                name="paymentMethod"
                                value="card"
                                disabled
                                onChange={this.onSelectPayment}
                                className="payment-radio"
                              />
                              <label
                                htmlFor="card"
                                className="payment-label disabled-label"
                              >
                                Card
                              </label>
                            </div>

                            <div className="payment-option">
                              <input
                                type="radio"
                                id="netBanking"
                                name="paymentMethod"
                                value="netBanking"
                                disabled
                                onChange={this.onSelectPayment}
                                className="payment-radio"
                              />
                              <label
                                htmlFor="netBanking"
                                className="payment-label disabled-label"
                              >
                                Net Banking
                              </label>
                            </div>

                            <div className="payment-option">
                              <input
                                type="radio"
                                id="upi"
                                name="paymentMethod"
                                value="upi"
                                disabled
                                onChange={this.onSelectPayment}
                                className="payment-radio"
                              />
                              <label
                                htmlFor="upi"
                                className="payment-label disabled-label"
                              >
                                UPI
                              </label>
                            </div>

                            <div className="payment-option">
                              <input
                                type="radio"
                                id="wallet"
                                name="paymentMethod"
                                value="wallet"
                                disabled
                                onChange={this.onSelectPayment}
                                className="payment-radio"
                              />
                              <label
                                htmlFor="wallet"
                                className="payment-label disabled-label"
                              >
                                Wallet
                              </label>
                            </div>

                            <div className="payment-option">
                              <input
                                type="radio"
                                id="cashOnDelivery"
                                name="paymentMethod"
                                value="cashOnDelivery"
                                checked={selectedPayment === 'cashOnDelivery'}
                                onChange={this.onSelectPayment}
                                className="payment-radio"
                              />
                              <label
                                htmlFor="cashOnDelivery"
                                className="payment-label"
                              >
                                Cash on Delivery
                              </label>
                            </div>
                          </div>

                          {/* Order Summary */}
                          <div className="order-summary-container">
                            <h2 className="order-summary-title">
                              Order Summary
                            </h2>
                            <p className="summary-items">
                              <span className="summary-label">
                                Total Items:{' '}
                              </span>
                              <span className="summary-value">
                                {cartList.length}
                              </span>
                            </p>
                            <p className="summary-price">
                              <span className="summary-label">
                                Total Price:{' '}
                              </span>
                              <span className="summary-value">
                                Rs {totalOrderPrice}/-
                              </span>
                            </p>
                          </div>

                          {/* Confirm Button */}
                          <button
                            type="button"
                            className={`confirm-order-button ${
                              selectedPayment !== 'cashOnDelivery'
                                ? 'disabled-button'
                                : ''
                            }`}
                            disabled={selectedPayment !== 'cashOnDelivery'}
                            onClick={this.onConfirmOrder}
                          >
                            Confirm Order
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </Popup>
              </div>
            </>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default CartSummary
