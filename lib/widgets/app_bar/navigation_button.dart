import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

class NavigationButton extends StatelessWidget {
  final bool isActive;
  final String navigation;
  final Widget child;
  final Function()? onNavigationClick;

  const NavigationButton({
    super.key,
    required this.isActive,
    required this.navigation,
    required this.child,
    this.onNavigationClick,
  });

  @override
  Widget build(BuildContext context) {
    if (isActive) {
      return OutlinedButton(
        onPressed: () {
          context.go(navigation);
          onNavigationClick?.call();
        },
        style: OutlinedButton.styleFrom(fixedSize: const Size.fromHeight(40)),
        child: child,
      );
    } else {
      return TextButton(
        onPressed: () {
          context.go(navigation);
          onNavigationClick?.call();
        },
        style: TextButton.styleFrom(
          fixedSize: const Size.fromHeight(40),
          padding: const EdgeInsets.symmetric(horizontal: 24),
        ),
        child: child,
      );
    }
  }
}
