import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

class NavigationButton extends StatelessWidget {
  final bool isActive;
  final String navigation;
  final Widget child;

  const NavigationButton({
    super.key,
    required this.isActive,
    required this.navigation,
    required this.child,
  });

  @override
  Widget build(BuildContext context) {
    if (isActive) {
      return OutlinedButton(
        onPressed: () {
          context.go(navigation);
        },
        style: OutlinedButton.styleFrom(fixedSize: const Size.fromHeight(40)),
        child: child,
      );
    } else {
      return TextButton(
        onPressed: () {
          context.go(navigation);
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
