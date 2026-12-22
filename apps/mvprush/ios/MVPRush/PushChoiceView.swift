#if APP_FCM
    import UIKit

    @MainActor
    final class PushChoiceView: UIViewController {
        private let turns = UISwitch()
        private let daily = UISwitch()
        private let canEnable: Bool
        private var settings: RushAlerts
        private let commit: (RushAlerts) -> Void
        init(_ initial: RushAlerts, save: @escaping (RushAlerts) -> Void) {
            settings = initial
            canEnable = initial.available
            commit = save
            super.init(nibName: nil, bundle: nil)
            title = loc("push")
        }
        @available(*, unavailable)
        required init?(coder: NSCoder) { fatalError() }
        override func viewDidLoad() {
            super.viewDidLoad()
            view.backgroundColor = UIColor(named: "Navy") ?? .systemBackground
            navigationItem.leftBarButtonItem = UIBarButtonItem(
                barButtonSystemItem: .cancel, target: self, action: #selector(cancel))
            navigationItem.rightBarButtonItem = UIBarButtonItem(
                barButtonSystemItem: .save, target: self, action: #selector(save))
            navigationController?.navigationBar.tintColor = .systemYellow
            let scroll = UIScrollView()
            scroll.translatesAutoresizingMaskIntoConstraints = false
            let list = UIStackView()
            list.translatesAutoresizingMaskIntoConstraints = false
            list.axis = .vertical
            list.spacing = 22
            view.addSubview(scroll)
            scroll.addSubview(list)
            let bounds = view.safeAreaLayoutGuide
            let inset = scroll.contentLayoutGuide
            NSLayoutConstraint.activate([
                scroll.topAnchor.constraint(equalTo: bounds.topAnchor),
                scroll.leadingAnchor.constraint(equalTo: bounds.leadingAnchor),
                scroll.trailingAnchor.constraint(equalTo: bounds.trailingAnchor),
                scroll.bottomAnchor.constraint(equalTo: bounds.bottomAnchor),
                list.topAnchor.constraint(equalTo: inset.topAnchor, constant: 24),
                list.leadingAnchor.constraint(equalTo: inset.leadingAnchor, constant: 20),
                list.trailingAnchor.constraint(equalTo: inset.trailingAnchor, constant: -20),
                list.bottomAnchor.constraint(equalTo: inset.bottomAnchor, constant: -24),
                list.widthAnchor.constraint(equalTo: scroll.frameLayoutGuide.widthAnchor, constant: -40),
            ])
            for (key, toggle, initial) in [("turns", turns, settings.turns), ("daily", daily, settings.daily)] {
                let text = UILabel()
                text.text = loc(key)
                text.font = .preferredFont(forTextStyle: .headline)
                text.adjustsFontForContentSizeCategory = true
                text.numberOfLines = 0
                text.isAccessibilityElement = false
                toggle.accessibilityLabel = loc(key)
                toggle.isOn = initial
                toggle.isEnabled = canEnable || initial
                toggle.onTintColor = .systemGreen
                let row = UIStackView(arrangedSubviews: [text, toggle])
                row.spacing = 14
                row.alignment = .center
                row.heightAnchor.constraint(greaterThanOrEqualToConstant: 48).isActive = true
                list.addArrangedSubview(row)
            }
            let info = UILabel()
            info.text = loc(canEnable ? "about_push" : "no_push")
            info.font = .preferredFont(forTextStyle: .body)
            info.adjustsFontForContentSizeCategory = true
            info.textColor = .secondaryLabel
            info.numberOfLines = 0
            list.addArrangedSubview(info)
        }
        @objc private func cancel() { dismiss(animated: true) }
        @objc private func save() {
            let next = RushAlerts(available: canEnable, turns: turns.isOn, daily: daily.isOn)
            dismiss(animated: true) { [commit] in commit(next) }
        }
    }
#endif
